use parley::{
    FontContext, FontFamily, FontWeight, Layout, LayoutContext, PositionedLayoutItem, StyleProperty,
};
use resvg::{tiny_skia, usvg};
use skrifa::{
    FontRef, GlyphId, MetadataProvider,
    instance::{NormalizedCoord, Size},
    outline::{DrawSettings, OutlinePen},
};
use std::{error::Error, fmt::Write as _, fs, path::Path};

type Result<T> = std::result::Result<T, Box<dyn Error>>;
const WEIGHT: f32 = 500.0;

#[derive(Default)]
struct PathData(String);
impl OutlinePen for PathData {
    fn move_to(&mut self, x: f32, y: f32) {
        write!(self.0, "M{x:.3} {y:.3}").unwrap();
    }
    fn line_to(&mut self, x: f32, y: f32) {
        write!(self.0, "L{x:.3} {y:.3}").unwrap();
    }
    fn quad_to(&mut self, a: f32, b: f32, x: f32, y: f32) {
        write!(self.0, "Q{a:.3} {b:.3} {x:.3} {y:.3}").unwrap();
    }
    fn curve_to(&mut self, a: f32, b: f32, c: f32, d: f32, x: f32, y: f32) {
        write!(self.0, "C{a:.3} {b:.3} {c:.3} {d:.3} {x:.3} {y:.3}").unwrap();
    }
    fn close(&mut self) {
        self.0.push('Z');
    }
}

// Return SVG paths in baseline-relative coordinates with a common capital height.
fn lettering(fonts: &mut FontContext, family: &str, text: &str, cap: f32) -> Result<(String, f32)> {
    let mut ctx = LayoutContext::new();
    let mut builder = ctx.ranged_builder(fonts, text, 1., false);
    builder.push_default(FontFamily::Source(family.into()));
    builder.push_default(StyleProperty::FontSize(100.));
    builder.push_default(StyleProperty::FontWeight(FontWeight::new(WEIGHT)));
    let mut layout: Layout<()> = builder.build(text);
    layout.break_all_lines(None);
    let mut paths = String::new();
    let mut scale = None;
    for line in layout.lines() {
        for item in line.items() {
            let PositionedLayoutItem::GlyphRun(batch) = item else {
                continue;
            };
            let run = batch.run();
            let data = run.font();
            let font = FontRef::from_index(data.data.as_ref(), data.index)?;
            let coords: Vec<_> = run
                .normalized_coords()
                .iter()
                .map(|v| NormalizedCoord::from_bits(*v))
                .collect();
            let size = Size::new(run.font_size());
            let metrics = font.metrics(size, coords.as_slice());
            let factor =
                *scale.get_or_insert(cap / metrics.cap_height.ok_or("font lacks cap height")?);
            let outlines = font.outline_glyphs();
            for g in batch.positioned_glyphs() {
                let outline = outlines.get(GlyphId::new(g.id)).ok_or("missing glyph")?;
                let mut pen = PathData::default();
                outline.draw(DrawSettings::unhinted(size, coords.as_slice()), &mut pen)?;
                write!(
                    paths,
                    "<path transform='translate({} {}) scale({factor} -{factor})' d='{}'/>",
                    g.x * factor,
                    (g.y - batch.baseline()) * factor,
                    pen.0
                )?;
            }
        }
    }
    Ok((paths, layout.width() * scale.ok_or("empty layout")?))
}
fn mark(x: f32, y: f32, height: f32) -> String {
    let curves = include_str!("../assets/mark-fragment.svg");
    format!(
        "<g transform='translate({x} {y}) scale({}) translate(-58 -6)' stroke='currentColor' fill='none' stroke-width='9.19' stroke-linecap='round' stroke-linejoin='round'>{curves}</g>",
        height / 388.
    )
}
fn write_download(dir: &Path, name: &str, svg: &str) -> Result<()> {
    let tree = usvg::Tree::from_str(svg, &usvg::Options::default())?;
    let size = tree.size().to_int_size();
    let mut image =
        tiny_skia::Pixmap::new(size.width() * 2, size.height() * 2).ok_or("invalid render size")?;
    resvg::render(
        &tree,
        tiny_skia::Transform::from_scale(2., 2.),
        &mut image.as_mut(),
    );
    fs::write(dir.join(format!("{name}.svg")), svg)?;
    image.save_png(dir.join(format!("{name}.png")))?;
    Ok(())
}

fn export(dir: &Path, name: &str, width: u32, height: u32, body: &str) -> Result<()> {
    let document = |ink: &str, backdrop: &str| {
        format!(
            "<svg xmlns='http://www.w3.org/2000/svg' width='{width}' height='{height}' viewBox='0 0 {width} {height}' color='{ink}'><title>Linebender</title>{backdrop}<g id='art' fill='currentColor'>{body}</g></svg>"
        )
    };

    // Keep the adaptive SVG used by the site header at its original URL.
    let adaptive = "<style>@media (prefers-color-scheme: dark) { :root { color: #fff } }</style>";
    fs::write(
        dir.join(format!("{name}.svg")),
        document("#161511", adaptive),
    )?;

    for (variant, ink, paper) in [
        ("transparent", "#161511", None),
        ("light", "#161511", Some("#f5f4ee")),
        ("dark", "#fff", Some("#333")),
    ] {
        let backdrop = paper.map_or_else(String::new, |color| {
            format!("<rect width='{width}' height='{height}' fill='{color}'/>")
        });
        let svg = document(ink, &backdrop);
        write_download(dir, &format!("{name}-{variant}"), &svg)?;
    }
    // Override the two curves' gradient strokes with the wordmark ink.
    let monochrome = "<style>#art path[stroke] { stroke: currentColor }</style>";
    for (variant, ink) in [("black", "#000"), ("white", "#fff")] {
        write_download(
            dir,
            &format!("{name}-{variant}"),
            &document(ink, monochrome),
        )?;
    }
    // Preserve the original paper PNG URLs.
    fs::copy(
        dir.join(format!("{name}-light.png")),
        dir.join(format!("{name}.png")),
    )?;
    Ok(())
}
fn main() -> Result<()> {
    let root = Path::new(env!("CARGO_MANIFEST_DIR"));
    let out = root.join("../../static/brand");
    fs::create_dir_all(&out)?;
    let mut fonts = FontContext::new();
    let bytes = include_bytes!("../assets/spacegrotesk.ttf").to_vec();
    if fonts
        .collection
        .register_fonts(bytes.into(), None)
        .is_empty()
    {
        return Err("could not register Space Grotesk".into());
    }
    let (word, width) = lettering(&mut fonts, "Space Grotesk", "Linebender", 44.)?;
    let lockup = format!(
        "{}<g transform='translate(100 81)'>{word}</g>",
        mark(24., 20., 80.)
    );
    export(&out, "lockup", (width + 124.).ceil() as u32, 120, &lockup)?;
    let logomark = mark(57.73, 32., 192.);
    export(&out, "logomark", 256, 256, &logomark)?;

    export_icons(&out, &logomark)
}

fn export_icons(out: &Path, logomark: &str) -> Result<()> {
    // The painted curves occupy x=58..198 and y=32..224 in the logomark.
    let icon = |width, height, style: &str, backdrop: &str| {
        format!(
            "<svg xmlns='http://www.w3.org/2000/svg' width='{width}' height='{height}' viewBox='58 32 140 192'><title>Linebender</title>{style}{backdrop}{logomark}</svg>"
        )
    };
    write_download(out, "icon", &icon(140, 192, "", ""))?;

    // Both curves run from teal to blue. The taller curve also has a middle stop.
    let palette = |teal, middle, blue| {
        format!(
            "stop[offset='0'] {{ stop-color: {teal} }} stop[offset='.5'] {{ stop-color: {middle} }} stop[offset='1'] {{ stop-color: {blue} }}"
        )
    };
    let light = palette("#27766e", "#276d88", "#395d96");
    let dark = palette("#89d9ce", "#75c5dc", "#91b8ee");
    for (name, colors, paper) in [
        ("icon-light", &light, "#f5f4ee"),
        ("icon-dark", &dark, "#333"),
    ] {
        let style = format!("<style>{colors}</style>");
        let backdrop = format!("<rect x='58' y='32' width='140' height='192' fill='{paper}'/>");
        write_download(out, name, &icon(140, 192, &style, &backdrop))?;
    }

    let style = format!("<style>{light} @media (prefers-color-scheme: dark) {{ {dark} }}</style>");
    fs::write(out.join("favicon.svg"), icon(32, 32, &style, ""))?;
    Ok(())
}
