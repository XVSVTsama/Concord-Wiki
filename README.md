![Concord Wiki 首页入场动画实录](assets/readme/concord-entry.gif)

# Concord Wiki

[![License](https://img.shields.io/github/license/XVSVTsama/Concord-Wiki?style=flat-square&label=License&color=informational)](LICENSE)
[![Deploy](https://github.com/XVSVTsama/Concord-Wiki/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/XVSVTsama/Concord-Wiki/actions/workflows/deploy.yml)
[![Site](https://img.shields.io/badge/Concord%20Wiki-Site-informational?style=flat-square)](https://concord-wiki.sinking.top/)

简体中文 · [English](README.en.md) · [Русский](README.ru.md)

**Concord 非官方文档**。这个仓库放着 Concord Wiki 的三语配置参考与文档站，内容覆盖入站、出站代理、代理组、DNS、路由规则、MITM、Mesh 与 API。页面按 [Concord 内核源码][source] 核对后写成；字段怎么用、默认值是什么、哪些情况有限制，都以对应版本的源码为准。

这是第三方项目，与 concord-net/concord 官方项目没有隶属关系，也不代表官方立场。仓库里有可构建的文档源文件、站点主题和一份完整示例，方便对照阅读，也可以在本地重新生成站点。

## 文档

* [文档站][site]
* [配置参考][config]
* [完整示例][example]
* [文档基线][baseline]

文档站可以按语言查看配置参考和完整示例。三语页面讲的是同一组配置主题和字段，每页顶部可以切换语言。

## 关于这份文档

### 文档范围

配置参考按 Concord 内核的配置结构来分，主要有：

* 全局配置：顶层选项、外部控制、Geo 数据和内存看门狗。
* 流量入站：代理端口、TUN 和协议服务端。
* 出站代理与策略组：节点协议、通用出站字段，以及 `select`、`url-test`、`smart` 等选路方式。
* DNS 与路由规则：上游服务器、`fake-ip`、`hosts`，以及规则语法、匹配顺序和子规则。
* MITM 与 Mesh：HTTPS 流量拦截、重写、脚本和模块，以及 tailnet 组网、名称和路由接管。
* API 与手册：外部控制接口，以及完整示例和操作手册。

完整示例里有一份带订阅、`smart` 策略组和注释开关的配置，可以对照着看。

### 编写方式

写页面时按 Concord 源码逐项核对：字段、默认值、适用条件和边界情况，以对应版本的实现为准。示例用来演示怎么写配置，不代替源码；源码里有限制或尚未支持的行为，会在相应页面注明。

基线记在 [CONCORD_BASELINE.md][baseline] 里，只有更新该文件时才会变化，不会自动跟随 Concord main 的最新提交。字段和行为也可能随内核版本或客户端实现不同，使用前请对照所用版本的官方源码。

### 三语版本

站点和 README 都提供简体中文、English、Русский 三个版本，章节和页面结构保持一致。README 是三份独立文件，站点每页顶部可以切换语言。

<img align="right" width="60%" src="assets/readme/kernel-starmap.gif" alt="Concord 内核星图交互实录">

## NORTH 设计

NORTH 是本仓库独立设计的编辑设计系统（Editorial Design System），以轻奢与杂志风的融合为核心，用来统一文档站的颜色、字体、间距、组件状态与动态效果；这个名字只在仓库内部使用。界面用暖炭黑、象牙白和少量黄铜色做出低调的质感，不靠大面积装饰；排版借用杂志的做法，用衬线标题、清楚的栅格、宽裕的留白和细分隔线，让长文读起来有翻页的节奏。

动态效果是 NORTH 的标志性特色。站点首页以入场动画开场，并引入可交互的**“内核星图”**：拖动可环绕视角，缩放可拉近拉远，点选星球或太阳切换观察原点，点击空白处触发一次 MITM 拦截演示。切换阅读字号、颜色基调、代码折叠和页面时，也遵循 NORTH 短而连贯的过渡节奏。

站点在“阅读工具”里提供四种颜色基调：默认的古铜金始终对应当前配色；选择其他基调后，浅色、深色与全站页面会同步切换。

* **古铜金（默认）**：暖炭黑、象牙白与古铜金强调，保持当前站点阅读质感。
* **青瓷**：松墨中性色配柔和青瓷绿强调；浅色为雾白与竹青。
* **暮蓝**：墨蓝中性色配银蓝强调；浅色为晨雾灰蓝。
* **陶土**：暖褐中性色配赭陶强调；浅色为米砂与陶土色。

颜色按用途命名，深浅主题分别核对对比度；标题用衬线、正文和控件用无衬线、代码用等宽，字号取固定比例。页面靠留白、对齐和细线分层，表格少用竖线和阴影；顶栏、侧栏、面包屑共用一套栅格，窄屏时顶栏收成移动底栏。控件补齐默认、悬停、聚焦、按下和禁用状态；发布前按同一份清单核对颜色、字体、间距、对比度、状态与动态效果。

<br clear="all">

## 仓库内容

* `docs/`：三语配置文档、手册和配套资源。
* `north/`：独立静态构建器，负责渲染内容、生成搜索索引和输出站点。
* `theme-north/`：站点模板、样式、脚本、字体和图像。
* `prototype/pages/`：手写原型页的源文件。
* `north.yml`：站点地址、三语导航、主题和构建设置。
* `requirements.txt`：Python 依赖及版本。
* `CONCORD_BASELINE.md`：文档所依据的 Concord 提交和基线更新规则。
* `.github/`：Issue 表单、PR 模板，以及贡献、安全与支持说明。
* `assets/`：README 用图。
* `LICENSE`：项目许可。

## 本地构建

需要 Python 3 和 [requirements.txt][requirements] 里的依赖，不用装外部文档框架。在仓库根目录运行：

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python -m north build --strict
```

页面会输出到 `site/`，目录可在 `north.yml` 的 `site_dir` 中改。`--strict` 会把构建中的警告当成错误，提交前可以用它检查文档和链接。

## 反馈与参与

文档错误、内容缺失和站点问题请按 [Issue 模板](https://github.com/XVSVTsama/Concord-Wiki/issues/new/choose) 提交；使用问题到 [Discussions](https://github.com/XVSVTsama/Concord-Wiki/discussions) 提问。提 Issue 或 PR 前先读 [贡献指南](.github/CONTRIBUTING.md)。

## 基线与许可

文档基线固定在 [CONCORD_BASELINE.md][baseline] 记录的 Concord 提交上，只有维护者决定时才更新。项目许可见 [LICENSE][license]；随仓库分发的字体使用 `theme-north/assets/fonts/licenses/` 下的 OFL 许可。

示例里出现的 GeoIP / GeoSite 默认 URL，只是默认值或用法示例，不是强制来源，也不是唯一选择。

## 免责声明

这是第三方非官方文档，与 [concord-net/concord][source] 官方项目没有隶属、合作或背书关系。使用、修改或转发仓库内容前，请自行评估风险，并遵守所在地区的法律法规。

[source]: https://github.com/concord-net/concord
[site]: https://concord-wiki.sinking.top/
[config]: https://concord-wiki.sinking.top/config/
[example]: https://concord-wiki.sinking.top/handbook/example/
[baseline]: CONCORD_BASELINE.md
[requirements]: requirements.txt
[license]: LICENSE
