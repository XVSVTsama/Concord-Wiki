![Concord Wiki homepage entrance animation](assets/readme/concord-entry.en.gif)

# Concord Wiki

[![License](https://img.shields.io/github/license/XVSVTsama/Concord-Wiki?style=flat-square&label=License&color=informational)](LICENSE)
[![Deploy](https://github.com/XVSVTsama/Concord-Wiki/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/XVSVTsama/Concord-Wiki/actions/workflows/deploy.yml)
[![Site](https://img.shields.io/badge/Concord%20Wiki-Site-informational?style=flat-square)](https://concord-wiki.sinking.top/)

English · [简体中文](README.md) · [Русский](README.ru.md)

**Concord Unofficial Documentation.** This repository contains the trilingual configuration reference and documentation site for Concord Wiki, covering inbounds, outbound proxies, proxy groups, DNS, routing rules, MITM, Mesh, and the API. Pages are written after checking the [Concord core source][source]: how each field is used, its default, and any limits all follow the source for the version being documented.

This is a third-party project with no affiliation to concord-net/concord and no claim to speak for it. The repository includes the documentation sources, site theme, and a full example, so you can read alongside the live site or rebuild it locally.

## Documentation

* [Documentation site][site]
* [Configuration reference][config]
* [Complete example][example]
* [Documentation baseline][baseline]

The site lets you read the configuration reference and complete example in each language. The three editions cover the same topics and fields, with a language switcher at the top of every page.

## About this documentation

### Scope

The configuration reference follows the structure of the Concord core configuration:

* General settings: top-level options, external control, Geo data, and the memory watchdog.
* Inbound traffic: proxy ports, TUN, and protocol servers.
* Outbound proxies and proxy groups: node protocols, common outbound fields, and routing methods such as `select`, `url-test`, and `smart`.
* DNS and routing rules: upstream servers, `fake-ip`, `hosts`, rule syntax, matching order, and sub-rules.
* MITM and Mesh: HTTPS interception, rewrites, scripts, modules, tailnet membership, and name and route takeover.
* API and handbook: the external control interface, plus the full example and handbook.

The complete example includes subscriptions, `smart` proxy groups, and commented switches you can read alongside the reference.

### How it is written

Each page is checked against the [Concord core source][source]: field names, defaults, conditions, and edge cases follow the implementation for the relevant version. Examples show how to write and combine a configuration; they do not replace the source. Where the source has limits or unsupported behavior, the page says so.

The baseline is recorded in [CONCORD_BASELINE.md][baseline] and changes only when that file is updated; it does not follow Concord main automatically. Fields and behavior can also vary by core version or client, so check the official source for the version you use.

### Language editions

The site and README come in Simplified Chinese, English, and Russian, with the same sections and page structure in each. Each README is a separate file, and the site has a language switcher at the top of every page.

<img align="right" width="60%" src="assets/readme/kernel-starmap.en.gif" alt="Concord kernel star map interaction">

## NORTH design

NORTH is an independently designed editorial design system for this repository, built around a blend of understated luxury and magazine-style design. It keeps the documentation site consistent across color, typography, spacing, component states, and motion; the name is kept internal to the repository. The interface uses warm charcoal, ivory, and a small amount of brass for a quiet, tactile feel without heavy decoration; the layout borrows from print magazines, with serif headings, a clear grid, generous white space, and fine dividers that give long reads the rhythm of turning pages.

Motion is a signature feature of NORTH. The homepage opens with an entrance animation and introduces an interactive **“kernel star map”**: drag to orbit, zoom in and out, click a planet or the sun to change the observation origin, and click empty space to trigger an MITM interception demo. Switching reading size, color tone, code folding, or pages also follows NORTH’s short, continuous transition rhythm.

The reader tools offer four color tones: the default Brass always maps to the current palette; other tones apply across light, dark and every page.

* **Brass (default)**: Warm charcoal, ivory and a brass accent — the current reading character.
* **Celadon**: Pine-ink neutrals with a soft celadon accent; mist white and bamboo green in light mode.
* **Dusk blue**: Ink-blue neutrals with a silver-blue accent; pale mist blue-grey in light mode.
* **Terracotta**: Warm umber neutrals with a terracotta accent; sand and clay in light mode.

Colors are named by role and checked for contrast in both themes. Headings use serif, body text and controls sans-serif, and code monospace, with sizes from a fixed scale. White space, alignment, and thin rules carry the hierarchy; tables avoid extra vertical rules and shadows. Top bars, sidebars, and breadcrumbs share one grid, and the top bar becomes mobile navigation on narrow screens. Controls cover default, hover, focus, pressed, and disabled states. Before release, one checklist covers color, type, spacing, contrast, state coverage, and motion.

<br clear="all">

## Repository contents

* `docs/`: trilingual configuration documentation, handbook, and supporting resources.
* `north/`: standalone static builder that renders content, builds the search index, and writes the site.
* `theme-north/`: site templates, styles, scripts, fonts, and images.
* `prototype/pages/`: source files for hand-authored prototype pages.
* `north.yml`: site URL, trilingual navigation, theme, and build settings.
* `requirements.txt`: Python dependencies with pinned versions.
* `CONCORD_BASELINE.md`: the Concord commit used by the documentation and baseline update rules.
* `.github/`: issue forms, PR templates, and contributing, security and support notes.
* `assets/`: images used in the READMEs.
* `LICENSE`: project license.

## Local build

You need Python 3 and the dependencies in [requirements.txt][requirements]; no external documentation framework is used. Run these commands from the repository root:

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python -m north build --strict
```

The output goes to `site/`; change `site_dir` in `north.yml` to use another directory. `--strict` treats build warnings as errors, which is handy for checking docs and links before a commit.

## Feedback and contributing

Report documentation errors, missing content and site problems with the [issue templates](https://github.com/XVSVTsama/Concord-Wiki/issues/new/choose); ask usage questions in [Discussions](https://github.com/XVSVTsama/Concord-Wiki/discussions). Read the [contributing guide](.github/CONTRIBUTING.en.md) before opening an issue or PR.

## Baseline and license

The documentation baseline is fixed at the Concord commit recorded in [CONCORD_BASELINE.md][baseline] and is updated only when the maintainer decides to. The project license is [LICENSE][license]; fonts shipped with the repo use the OFL licenses under `theme-north/assets/fonts/licenses/`.

GeoIP / GeoSite URLs in the examples are defaults or usage examples, not required sources and not the only choice.

## Disclaimer

This repository is third-party unofficial documentation. It is not affiliated with, partnered with, or endorsed by the [concord-net/concord][source] project. If you use, modify, or redistribute its contents, assess the risks yourself and follow the laws that apply to you.

[source]: https://github.com/concord-net/concord
[site]: https://concord-wiki.sinking.top/en/
[config]: https://concord-wiki.sinking.top/en/config/
[example]: https://concord-wiki.sinking.top/en/handbook/example/
[baseline]: CONCORD_BASELINE.md
[requirements]: requirements.txt
[license]: LICENSE
