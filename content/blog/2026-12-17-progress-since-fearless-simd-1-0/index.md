+++
title = "Progress on Fearless SIMD since v1.0"
authors = ["Shnatsel"]
+++

[`fearless_simd`](https://crates.io/crates/fearless_simd) is a crate for all things SIMD: portable SIMD abstractions, function multi-versioning to take advantage of the latest CPUs, and safe access to platform intrinsics for low-level control.

The crate has gained rapid adoption after v1.0. We now have 150 direct dependents and 2700 total dependents, compared to just 30 direct dependents prior to v1.0! Much of the work done since then is driven by the needs of the new users of the crate, and in many cases was contributed by them!

So let's take a look at what has changed between v1.0 and the current v1.3.

## More portable operations

- **Masks** have much better-rounded API, with more operations supported on them. v1.0 shipped a rather barebones set, following the refactor to support AVX-512 with its compact mask representation, but that is now corrected.
- **Float classification:** `is_nan`, `is_infinite`, `is_finite`, `is_subnormal`, `is_normal`, `is_sign_positive`, `is_sign_negative`
- **Rounding operations on floats** with behavior identical to scalar rounding are now supported. It is faster than the scalar version, but slower than `round_ties_even` which is natively implemented in SIMD hardware.
- **Widening operations** on integers were added: addition, multiplication, pairwise addition, and [pairwise dot product](https://docs.rs/fearless_simd/latest/fearless_simd/trait.SimdIntWiden.html#tymethod.pairwise_dot_product). These operations work in generic contexts too.
- **Unsigned absolute value** which can never overflow is now supported. It required some API additions to make it usable in generic contexts. As a bonus, you can now generically reinterpret signed values as unsigned (and vice versa).
- Many minor additions for drop-in compatibility with `std::simd`: `swap_bytes`, `reverse_bits`, `to_degrees`, `to_radians`, `recip`, `to_bits`/`from_bits`, `clamp`

## Performance improvements

- **Accurate fused multiply-add** is now fast on SSE2 and WASM, not just SSE4.2 ([#394](https://github.com/linebender/fearless_simd/pull/394)). This is a continuation of the work that [found bugs in Rust standard library and musl libc](https://shnatsel.github.io/implementing-fma-finding-bugs-in-std/).
- **512-bit wide swizzles** are now vectorized on 128-bit targets ([#392](https://github.com/linebender/fearless_simd/pull/392)). [The original optimization work](https://shnatsel.github.io/improving-std-simd-swizzle-dyn/) which we've also contributed to `std::simd` omitted them, but benchmarks showed that 16 vector shuffle instructions are still significantly faster than 64 scalar instructions.
- **64-bit integers** on x86 without AVX-512 are now faster for many operations that aren't directly implemented in hardware ([#407](https://github.com/linebender/fearless_simd/pull/407))
- `trunc`, `floor`, `ceil` and `round_ties_even` now use explicit SIMD implementations on SSE2 ([#430](https://github.com/linebender/fearless_simd/pull/430), [#432](https://github.com/linebender/fearless_simd/pull/432)). These same methods on `f32` and `f64` also turned out to be extremely slow in the Rust standard library on x86, even on recent CPUs. [Michael Schmidt](https://github.com/RunDevelopment) who spearheaded this work also [reported this to LLVM](https://github.com/llvm/llvm-project/issues/226465). [A PR to improve these functions in LLVM](https://github.com/llvm/llvm-project/pull/226513) was filed promptly by an LLVM contributor, but it is still open.
- A smattering of other optimizations, see [the full changelog](https://github.com/linebender/fearless_simd/blob/main/CHANGELOG.md) for more details.

## A more powerful kernel! macro

The [`kernel!` macro](https://docs.rs/fearless_simd/latest/fearless_simd/macro.kernel.html) allows calling platform intrinsics safely. It underpins all of Fearless SIMD internally, and also exported publicly so you could call an intrinsic that Fearless SIMD doesn't provide a portable wrapper for. It's also [the reason Fearless SIMD has orders of magnitude less `unsafe` code](https://shnatsel.github.io/safe-simd-in-rust-even-on-the-inside/) than other similar crates. 

With it being such a critical part of the design, we were very conservative with what kind of inputs the macro accepts. It was implemented as a declarative macro to ease auditing it and lower build times, and allowed defining only functions without any lifetimes or generic parameters (other than `impl Trait`).

However, [Orson Peters](https://github.com/orlp) [extended the macro](https://github.com/linebender/fearless_simd/pull/436) to support lifetimes and const generic arguments, and managed to convince us that his changes are sound.

This is likely the macro's final form, because it covers everything you might reasonably want in a compute kernel that calls platform intrinsics, and we want to keep the audit surface small and simple.

## Build times

Due to the foundational nature of Fearless SIMD, compile time remains a priority. A lot of crates are depending on it, many of them transitively, and it is important to keep the build times in check.

With more functionality added since v1.0, the from-scratch build times have increased. These are mostly expected small increases due to the added code. The one outlier are the compress/expand operations: their complex emulation for non-AVX-512 targets increasing debug mode build times by 10%. In retrospect they should have been put behind a non-default Cargo feature, but it is too late now that they have shipped on a stable release. This is a price we pay for stability.

All the obvious ways to improve compile time have already been taken prior to releasing v1.0. 

One trick that saves us a lot of build time is that most of our code is generic, and does not emit any LLVM IR until it is actually used. But we can't really push it much further.

We also kept the `#[simd]` convenience macro in a separate crate `fearless_simd_macros` with no dependency edge to `fearless_simd`, so Cargo can compile its `syn` dependency in parallel with `fearless_simd`. Of course, if you don't use the `#[simd]` macro you don't pay for `syn` at all, but we want the most ergonomic option to also compile quickly.

The vast majority of the time is now spent in two places:

1. Compiler frontend: type-checking and borrow-checking
2. Emitting and processing debug information (in debug builds only)

To pay less for debug information, you can use a faster linker such as [mold](https://github.com/rui314/mold) or [wild](https://github.com/wild-linker/wild) for debug builds, or [configure the compiler to emit less debug info](https://kobzol.github.io/rust/rustc/2025/05/20/disable-debuginfo-to-improve-rust-compile-times.html).

As for the compiler frontend, even aggressive removal of code that risks runtime regressions only improves build times by about 5%. The only impactful thing left to do is parallelizing the processing this code. Fortunately for us, the Rust parallel frontend [that just got enabled on nightly](https://blog.rust-lang.org/2026/11/16/enabling-parallel-frontend-on-nightly/) accomplishes exactly that! With 8 frontend threads (`--jobs-frontend=8`) it cuts the clean build time of `fearless_simd` in half. There are [more performance improvements coming for the parallel frontend](https://technop.org/blog/tpde/), so we expect this bottleneck to diminish further in the future.
