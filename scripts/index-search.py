"""Build Pagefind's static index and vocabulary for spelling suggestions."""

from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import re
import subprocess
import unicodedata


class PageWords(HTMLParser):
    def __init__(self, words):
        super().__init__()
        self.words = words
        self.in_content = False
        self.skip_text = False

    def handle_starttag(self, tag, attrs):
        if tag == "main":
            self.in_content = "data-pagefind-body" in dict(attrs)
        if tag in ("script", "style"):
            self.skip_text = True

    def handle_endtag(self, tag):
        if tag == "main":
            self.in_content = False
        if tag in ("script", "style"):
            self.skip_text = False

    def handle_data(self, text):
        if self.in_content and not self.skip_text:
            normalized = unicodedata.normalize("NFD", text.lower())
            normalized = "".join(char for char in normalized if not unicodedata.combining(char))
            self.words.update(re.findall(r"\b[a-z][a-z_]*\b", normalized))


def patch_pagefind_errors(bundle):
    # Pagefind 1.6.0 drops chunk errors and starts initialization in a detached
    # promise. Its search methods surface initialization errors via getPtr().
    load_chunk = '"load_index_chunk"))'
    for filename, options in (("pagefind.js", "options2"), ("pagefind-worker.js", "options")):
        runtime = bundle / filename
        source = runtime.read_text(encoding="utf-8")
        init = f"this.init({options}?.language)"
        for before, after in (
            (load_chunk + ".catch(()=>{});", load_chunk + ";"),
            (init + ";", init + ".catch(()=>{});"),
        ):
            if source.count(before) != 1:
                raise SystemExit(f"Pagefind error-handling patch no longer matches {filename}.")
            source = source.replace(before, after, 1)
        runtime.write_text(source, encoding="utf-8")


public = Path("public")
subprocess.run(["npx", "--yes", "pagefind@1.6.0", "--site", str(public)], check=True)
bundle = public / "pagefind"
patch_pagefind_errors(bundle)
words = Counter()
for page in sorted(public.rglob("index.html")):
    parser = PageWords(words)
    parser.feed(page.read_text(encoding="utf-8"))
    parser.close()

if not words:
    raise SystemExit("No searchable page content found. Run zola build first.")
(bundle / "words.txt").write_text(
    "\n".join(word for word, count in words.most_common()), encoding="utf-8"
)
