---
description: "Concord MITM Stash 覆写（.stoverride）：顶层键、arguments、http、cron、rules、dns 与 hosts 说明。"
---

# Stash 覆写 {#stash}

Stash 覆写文件是一份 YAML，可同时组合多个顶层键。没有声明的键不会覆盖目标配置；`arguments` 用于声明当前覆写的可填参数并生成参数表单，正文可通过 `${args.*}` 引用这些参数：

```yaml
name: Example
arguments:
  region:
    type: select
    default: HK
    options: [HK, JP]
http:
  mitm:
    - "*.example.com"
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
script-providers:
  clean:
    url: https://cdn.test/clean.js
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

对于不含 `[段名]` 形式分段行的文件，只要 YAML 顶层出现 `http`、`script-providers`、`cron`、`rules`、`tiles`、`dns`、`hosts` 中的任意一个键，就会按 Stash 覆写解析。`tiles` 只供应用界面使用，模块会忽略它。

## 顶层键 {#top-level}

```yaml
arguments:
http:
cron:
rule-providers:
script-providers:
dns:
hosts:
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
tiles: [] # 仅供应用界面使用，模块忽略
```

`rules` 使用列表形式；没有写出的键不会覆盖已有配置。

- [覆写参数](arguments.md)：`arguments` 参数声明、YAML 锚点与合并键
- HTTP 引擎：`http` 负责 MITM 主机、URL/头部/正文重写、mock 与脚本，见 [mitm](mitm.md)、[force-http-engine](force-http-engine.md)、[url-rewrite](url-rewrite.md)、[header-rewrite](header-rewrite.md)、[body-rewrite](body-rewrite.md)、[mock](mock.md)、[script](script.md)
- [定时任务](cron.md)：`cron` 定时脚本
- [管理脚本](script-providers.md)：[`script-providers`](script-providers.md#script-providers) 脚本来源
- [规则](rules.md)：`rules` 规则行
- [规则集](rule-providers.md)：[`rule-providers`](rule-providers.md#rule-providers) 规则集声明
- [DNS 服务](dns.md)：`dns` DNS 列表
- [Hosts](hosts.md)：[`hosts`](hosts.md#hosts) 域名解析
