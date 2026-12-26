# 贡献指南

[English](CONTRIBUTING.en.md) | [Русский](CONTRIBUTING.ru.md)

本站是非官方 Concord 文档，内容对齐 [`CONCORD_BASELINE.md`](../CONCORD_BASELINE.md) 钉住的内核提交。字段与行为以 Concord 官方源码为准。

## 提 Issue 前

- 先搜索已有 Issue，避免重复。
- 一事一帖。文档错误附页面链接、当前写法、正确写法和依据（源码或官方文档链接），并注明对照的内核版本；超出基线版本的新字段先说明版本。
- 使用问题请到 Discussions；内核本身的问题请到 concord-net/concord，客户端问题请到 FlClash。
- 交流保持就事论事，不人身攻击。

## 改文档

- 字段说明以源码为准，不猜测；未确认的内容明确标注未确认。
- 三语同步：同一页面的 zh/en/ru 一起改；改不了的语言在 PR 里注明。
- 示例配置要能通过内核校验。
- 基线版本变更单独提 PR，不混在内容修改里，并遵循 `CONCORD_BASELINE.md` 的更新规则：先讨论、确认后再改。

## 本地构建

```bash
pip install -r requirements.txt
python3 -m north build --strict
```

严格构建必须通过。

## 提 PR

- 一事一 PR，说明改了哪些页面、依据是什么，并关联相关 Issue。
- 按 PR 模板填写检查清单。
