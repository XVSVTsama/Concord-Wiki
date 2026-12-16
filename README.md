# Concord Wiki（非官方）

> **⚠️ 非官方声明：本站为第三方非官方文档，与 [concord-net/concord](https://github.com/concord-net/concord) 官方项目无隶属关系，未经其背书。内容由第三方整理，可能滞后或有误；字段与行为请以官方仓库与源码为准。**

本站以 [MetaCubeX/Meta-Docs](https://github.com/MetaCubeX/Meta-Docs) 的 mihomo 配置文档为基础，经 Concord 源码核对改写，并加入 Concord 自有内容。Concord 相对 mihomo 全新增加的重要内容（新协议、新代理组类型、新子系统等）在站点中以紫调「✦ Concord 新增」徽章与紫色标题标记，架构性重做的内容（如 Mesh）以「✦ Concord 架构」徽章标记；小的新增字段与行为变动不标记。紫色字段标题表示该字段为 Concord 独有，或语义（含架构性语义变化）、实际行为与通用字段有足够差异；与通用字段无异的保持全局色。

[Concord](https://github.com/concord-net/concord) 配置文档站，客观描述 Concord 内核的配置字段与行为。

- 站点：https://xvsvtsama.github.io/Concord-Wiki/（中文）、https://xvsvtsama.github.io/Concord-Wiki/en/（English）、https://xvsvtsama.github.io/Concord-Wiki/ru/（Русский）
- 社区：FlClash Telegram [频道](https://t.me/FlClash) 与 [群组](https://t.me/+G-veVtwBOl4wODc1)（FlClash 社区，非 Concord 官方）
- 内容范围：入门（安装、运行与服务、客户端与面板、常见问题）、手册（配置语法、完整示例）、配置文档（全局、DNS、入站、出站代理、代理集合、代理组、规则、规则集合、MITM、Mesh、NTP 等）与控制 API 说明，提供简体中文、English、Русский 三语（中文为默认，英文在 `/en/`，俄文在 `/ru/`）。

## 出处与版本锚点

- 本站文档基于 [MetaCubeX/Meta-Docs](https://github.com/MetaCubeX/Meta-Docs) 的 `/config/` 部分整理改写，整理时所据提交：`ae1be0ea31418552f79529cd54d3f7333b3cf7bf`。
- 文档内容对应 Concord 提交：`62ba5f98e7de41dc517dc0166fa4b15f241a26c4`（2026-12-16）。Concord 更新后，字段与行为以其源码为准，本站随之增量同步并更新此锚点。
- 手册区（`docs/handbook/`）为本站自写：配置语法按 YAML 与 Concord 校验行为编写，完整示例为本站编写的场景化配置，字段语义经 Concord 源码核对。
- 英文与俄文版（`docs/**/*.en.md`、`docs/**/*.ru.md`）为本站中文原文的翻译，术语全站统一；未抄 Meta-Docs 的英/俄版。
- 站点首页（`docs/index.md`）与入门区（`docs/startup/`）译改自 concord-net/concord 的 `README.md` 与 `docs/usage.md`（同一提交），2026-12-16 翻译改写。

## 本地构建

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/mkdocs serve   # 本地预览
.venv/bin/mkdocs build --strict   # 构建到 site/ 目录
```

## 部署

推送到 `main` 分支后，GitHub Actions（`.github/workflows/deploy.yml`）自动用 MkDocs Material 构建并部署到 GitHub Pages。仓库 Settings → Pages 的 Source 需设为 **GitHub Actions**。

## 许可

本站内容按来源分类，权利与授权各不相同：

- **Meta-Docs 整理改写部分**（配置文档主体）：整理改写自 [MetaCubeX/Meta-Docs](https://github.com/MetaCubeX/Meta-Docs) 的 `/config/` 部分（锚点提交见上），其权利归原作者所有。Meta-Docs 未附许可证，本仓库不对该部分授予任何权利；复用前请取得原作者许可。
- **Concord 译改部分**（站点首页与入门区）：译改自 [concord-net/concord](https://github.com/concord-net/concord) 的 `README.md` 与 `docs/usage.md`，依 [GPL-3.0-or-later](LICENSE) 发布，2026-12-16 翻译改写。
- **本站自写部分**（手册区）：配置语法与完整示例为本站编写，示例字段语义据 Concord 源码核对，依 GPL-3.0-or-later 发布。
- **本站翻译部分**（英文、俄文版）：译自本站中文原文，为本站贡献，依 GPL-3.0-or-later 发布；其中配置文档的翻译不改变其源自 Meta-Docs 改写部分的权利归属（见上）。
- **本站原创与改写贡献**：Copyright © 2026 Concord-Wiki contributors，依 GPL-3.0-or-later 发布。此授权只覆盖贡献者有权授权的部分，不覆盖上述 Meta-Docs 原文的权利。
- **第三方组件**（构建时引入，未 vendored 入仓）：Material for MkDocs（MIT）、MkDocs（BSD-2-Clause）、mkdocs-git-revision-date-localized-plugin（MIT）、mkdocs-static-i18n（MIT）、jieba（MIT）、Font Awesome 图标（CC BY 4.0）、Material 图标（Apache-2.0）、Twemoji 图形（CC BY 4.0）。
