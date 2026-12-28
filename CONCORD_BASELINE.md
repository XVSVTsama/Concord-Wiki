# Concord Core Baseline

The Concord source baseline for this site's documentation is pinned to the following commit:

- Concord commit: [`75f4014f32e149732979cf167485820199263400`](https://github.com/concord-net/concord/commit/75f4014f32e149732979cf167485820199263400)
- Commit time: 2026-12-21 01:24:17 +08:00
- Relative to stable release: the 93rd commit after `v0.1.0+3` (no matching release tag; used by FlClash `v0.9.7`)
- Source: FlClash GitHub Actions `build` [#504](https://github.com/concord-net/FlClash/actions/runs/50665864389) (`release v0.9.7`, run `50665864389`, succeeded, triggered 2026-12-21 02:52 +08:00; same commit and submodule as latest successful main run [#505](https://github.com/concord-net/FlClash/actions/runs/50665864400))
- Source FlClash commit: `d488ab617865816df06690b39a98f5a14c9b7f46`
- Pinned on: 2026-12-28
- Documentation verification: in progress against baseline commit `75f4014f32e149732979cf167485820199263400` (previous baseline `597a1daa411e65fbe7f4f1d2610ea8c276a20956` verified 2026-12-20; will mark complete once all three language editions are re-checked page by page)

## Update rules

The baseline changes only after an explicit maintainer decision. It does not automatically follow new commits on Concord main or in FlClash.

1. Find the commit of the FlClash `build` workflow's latest successful run and read the `concord` submodule commit recorded by that commit.
2. Compare the current baseline with the new commit, list the changes, and let the maintainer decide.
3. After confirmation, update this file and the corresponding line in README, then sync `docs/` to the new baseline.
