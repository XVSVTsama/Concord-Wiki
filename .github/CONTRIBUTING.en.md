# Contributing

[中文](CONTRIBUTING.md) | [Русский](CONTRIBUTING.ru.md)

This is unofficial Concord documentation, aligned with the core commit pinned in [`CONCORD_BASELINE.md`](../CONCORD_BASELINE.md). Field definitions and behaviour follow the official Concord source code.

## Before opening an issue

- Search existing issues first to avoid duplicates.
- One topic per issue. For documentation errors, include the page URL, what it currently says, what it should say, and a source (link to source code or official docs), plus the core version you checked against. For fields newer than the baseline, state the version.
- Usage questions belong in Discussions. Core issues belong in concord-net/concord, client issues in FlClash.
- Keep discussion factual; no personal attacks.

## Editing documentation

- Base field descriptions on source code; do not guess. Mark unconfirmed content as unconfirmed.
- Keep the three languages in sync: edit zh/en/ru of a page together, or note in the PR which languages are not updated.
- Example configurations must pass core validation.
- Baseline version changes go in a separate PR, never mixed with content edits, and follow the update rules in `CONCORD_BASELINE.md`: discuss first, change after confirmation.

## Local build

```bash
pip install -r requirements.txt
python3 -m north build --strict
```

The strict build must pass.

## Pull requests

- One topic per PR. State which pages changed, on what evidence, and link the related issue.
- Fill in the PR template checklist.
