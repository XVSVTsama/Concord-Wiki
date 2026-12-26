# Concord Core Baseline

The Concord source baseline for this site's documentation is pinned to the following commit:

- Concord commit: [`597a1daa411e65fbe7f4f1d2610ea8c276a20956`](https://github.com/concord-net/concord/commit/597a1daa411e65fbe7f4f1d2610ea8c276a20956)
- Commit time: 2026-12-20 05:29:01 +08:00
- Relative to stable release: the 83rd commit after `v0.1.0+3` (no matching release tag)
- Source: FlClash GitHub Actions `build` [#503](https://github.com/concord-net/FlClash/actions/runs/50545793575) (`release v0.9.7-pre.2`, run `50545793575`, succeeded, triggered 2026-12-20 06:07 +08:00)
- Source FlClash commit: `6f229a237c25623a1506c007821f255639ebe1c6`
- Pinned on: 2026-12-20
- Documentation verification: all three language editions have been checked page by page against baseline commit `597a1daa411e65fbe7f4f1d2610ea8c276a20956` (2026-12-20)

## Update rules

The baseline changes only after an explicit maintainer decision. It does not automatically follow new commits on Concord main or in FlClash.

1. Find the commit of the FlClash `build` workflow's latest successful run and read the `concord` submodule commit recorded by that commit.
2. Compare the current baseline with the new commit, list the changes, and let the maintainer decide.
3. After confirmation, update this file and the corresponding line in README, then sync `docs/` to the new baseline.
