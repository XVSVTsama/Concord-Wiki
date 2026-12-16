# Concord Wiki (Unofficial)

> **⚠️ Unofficial notice: This is third-party unofficial documentation. It is not affiliated with or endorsed by the official [concord-net/concord](https://github.com/concord-net/concord) project. The content is compiled by a third party and may lag behind or contain errors; for fields and behaviour, the official repository and source code prevail.**

This site is based on the mihomo configuration documentation from [MetaCubeX/Meta-Docs](https://github.com/MetaCubeX/Meta-Docs), rewritten after checking it against the Concord source code, with Concord's own content added. Major content newly added in Concord relative to mihomo (such as MITM, the JSON-RPC API and the memory watchdog) is marked on the site with a purple "✦ New in Concord" badge; architecturally reworked content (such as Mesh) is marked with a "✦ Concord Architecture" badge; existing concepts, protocols or policy names introduced by Concord that mihomo does not have (such as the NaiveProxy protocol, the smart proxy group and the REJECT variants) are marked with a "✦ Introduced in Concord" badge. Badges mark major content only; purple titles also mark individual fields unique to Concord or differing enough from mihomo. A purple field title means the field is unique to Concord, or its semantics (including architectural semantic changes) and actual behaviour differ enough from the common field; fields that do not differ from the common field keep the global colour.

A documentation site for [Concord](https://github.com/concord-net/concord), objectively describing the configuration fields and behaviour of the Concord core.

- Site: https://concord-wiki.xvsvt.dynv6.net/ (Simplified Chinese), https://concord-wiki.xvsvt.dynv6.net/en/ (English), https://concord-wiki.xvsvt.dynv6.net/ru/ (Russian)
- Community: FlClash Telegram [channel](https://t.me/FlClash) and [group](https://t.me/+G-veVtwBOl4wODc1) (the FlClash community, not official Concord channels)
- Scope: Getting started (installation, running and services, clients and dashboards, FAQ), Handbook (complete example), configuration documentation (general, DNS, inbound, outbound proxies, proxy providers, proxy groups, rules, rule providers, MITM, Mesh, NTP, etc.) and the control API, in Simplified Chinese, English and Russian (Chinese by default, English under `/en/`, Russian under `/ru/`).

## Provenance and version anchors

- This site's documentation is adapted and rewritten from the `/config/` part of [MetaCubeX/Meta-Docs](https://github.com/MetaCubeX/Meta-Docs), based on commit `ae1be0ea31418552f79529cd54d3f7333b3cf7bf`.
- The documentation corresponds to Concord commit `62ba5f98e7de41dc517dc0166fa4b15f241a26c4` (2026-12-16). As Concord evolves, its source code prevails for fields and behaviour; this site is updated incrementally and this anchor is revised accordingly.
- The Handbook section (`docs/handbook/`) is written by this site: the configuration syntax follows YAML and Concord's validation behaviour, and the complete example is a scenario-based configuration written by this site, with field semantics checked against the Concord source code.
- The English and Russian versions (`docs/**/*.en.md`, `docs/**/*.ru.md`) are translations of this site's Chinese originals, with consistent terminology throughout; they are not copied from the English/Russian versions of Meta-Docs.
- The homepage (`docs/index.md`) and the Getting started section (`docs/startup/`) are translated and adapted from concord-net/concord's `README.md` and `docs/usage.md` (same commit), translated and adapted on 2026-12-16.

## Local build

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/mkdocs serve   # local preview
.venv/bin/mkdocs build --strict   # build into the site/ directory
```

## Deployment

Pushing to the `main` branch triggers GitHub Actions (`.github/workflows/deploy.yml`) to build the site with MkDocs Material and deploy it to GitHub Pages. The Source under repository Settings → Pages must be set to **GitHub Actions**. A scheduled daily run also redeploys the site to refresh the project statistics shown on the homepage.

## Licence

The content of this site is categorised by source, with different rights and licences for each category:

- **Adapted from Meta-Docs** (the main body of the configuration documentation): adapted and rewritten from the `/config/` part of [MetaCubeX/Meta-Docs](https://github.com/MetaCubeX/Meta-Docs) (anchor commit above); rights belong to the original authors. Meta-Docs carries no licence, and this repository grants no rights to that part; obtain permission from the original authors before reusing it.
- **Translated and adapted from Concord** (the homepage and the Getting started section): translated and adapted from [concord-net/concord](https://github.com/concord-net/concord)'s `README.md` and `docs/usage.md`, released under [GPL-3.0-or-later](LICENSE), translated and adapted on 2026-12-16.
- **Written by this site** (the Handbook section): the configuration syntax and the complete example are written by this site, with example field semantics checked against the Concord source code, released under GPL-3.0-or-later.
- **Translations by this site** (the English and Russian versions): translated from this site's Chinese originals as a contribution of this site, released under GPL-3.0-or-later; translating the configuration documentation does not change the rights in the parts adapted from Meta-Docs (see above).
- **Original and adaptation contributions of this site**: Copyright © 2026 Concord-Wiki contributors, released under GPL-3.0-or-later. This licence covers only the parts the contributors have the right to license, and does not cover the rights in the original Meta-Docs text mentioned above.
- **Third-party components** (pulled in at build time, not vendored into this repository): Material for MkDocs (MIT), MkDocs (BSD-2-Clause), mkdocs-git-revision-date-localized-plugin (MIT), mkdocs-static-i18n (MIT), jieba (MIT), Font Awesome icons (CC BY 4.0), Material icons (Apache-2.0), Twemoji graphics (CC BY 4.0).
