# Frontend Director integration baseline

The public Ops Codex OS is the routing authority. The Design OS registry is a read-only source for consumers through its authorized channel. Product repositories own implementation and acceptance. This record contains only public integration evidence.

## Reconciliation

- [PR #67](https://github.com/menezesx2k26-byte/ops-codex-os/pull/67) starts from public branch head `a4c3c473410725aefa144d73fb7ada1d8776a8c8`.
- Main was observed at `49b6d929158e776d724a51e7ebb772d59edd6496`. The reconciliation advances the existing PR branch from its observed head and incorporates the public [#79 image parity gate](https://github.com/menezesx2k26-byte/ops-codex-os/pull/79) for exact-head verification.
- The approved-image path requires actual browser comparison and retains the reviewed upstream pin. A successful test workflow verifies the checked-out policy and tests. It does not establish that an individual product meets its visual acceptance criteria.
- Source admission remains fail-closed. The Director records canonical origin, immutable pin, license decision, reason and reuse mode. Independent review occurs on a stable candidate.

## Reproduce

Run the full Python contract suite from the repository root.

~~~sh
PYTHONDONTWRITEBYTECODE=1 python -m unittest discover -s tests -v
git diff --check
git rev-parse HEAD
~~~

The Frontend Director workflow verifies the exact pull request head and reports the checkout SHA before running the suite. Use that run's checkout receipt and logs when attributing a result to a commit. Private runtime and product evidence stay in their owning repository.

**PRODUCTION_NO_GO**
