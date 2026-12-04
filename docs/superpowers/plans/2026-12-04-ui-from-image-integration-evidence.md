# Frontend Director / UI From Image integration evidence

- Upstream: https://github.com/Ixe1/ui-from-image
- Pin: 87ebe2e9b99ae22ae76deaa2a20aae66b43adb63
- Integration PR: #79.
- Full upstream checkout, nine tracked files, clean origin and pin verified; resolver replay returned identical location.
- No explicit upstream license file at pin; no redistribution. Resolve on demand.
- RED: 2 new contract tests failed before implementation. GREEN: 19 focused tests, 45 Python repository tests; diff check clean.
- Windows comparator smoke on DESKTOP-L6CITUI: CPython 3.13.15, Pillow 13.0.0, isolated uv environment. Upstream concept example, 941 x 1672: identical pair 0/1,573,352 changed pixels; 100x100 synthetic magenta alteration 10,000/1,573,352 changed pixels (0.6356%). Both same-size, no resize. JSON output verified by assertions.
- Default Python 3.15 lacked Pillow. Use pinned isolated compatible runtime, not a global dependency installation.
- This validates the integration and comparator, not visual approval of any actual product UI. Project-specific browser capture, functional, accessibility and fidelity gates remain mandatory.
