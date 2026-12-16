# Concord Wiki

> **⚠️ 非官方声明：本站为第三方非官方文档，与 [concord-net/concord](https://github.com/concord-net/concord) 官方项目无隶属关系，未经其背书。内容由第三方整理，可能滞后或有误；字段与行为请以官方仓库与源码为准。**

[Concord](https://github.com/concord-net/concord) 配置文档站，客观描述 Concord 内核的配置字段与行为。

- 站点：https://xvsvtsama.github.io/Concord-Wiki/
- 内容范围：配置文档（全局、DNS、入站、出站代理、代理集合、代理组、规则、规则集合、MITM、Mesh、NTP 等）与控制 API 说明，只提供简体中文。

## 出处与版本锚点

- 本站文档基于 [MetaCubeX/Meta-Docs](https://github.com/MetaCubeX/Meta-Docs) 的 `/config/` 部分整理改写，整理时所据提交：`ae1be0ea31418552f79529cd54d3f7333b3cf7bf`。
- 文档内容对应 Concord 提交：`62ba5f98e7de41dc517dc0166fa4b15f241a26c4`（2026-12-16）。Concord 更新后，字段与行为以其源码为准，本站随之增量同步并更新此锚点。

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

文档内容整理自 MetaCubeX/Meta-Docs，其权利归原作者所有；本站新增与改写部分随仓库一同发布。
