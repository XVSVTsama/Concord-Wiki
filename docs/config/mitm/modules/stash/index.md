---
description: "Concord MITM Stash 覆写（.stoverride）：顶层键、arguments、http、cron、rules、dns 与 hosts 说明。"
---

# <span class="concord-new-title">Stash 覆写</span> <span class="concord-new-badge">✦ Concord 新增</span> {#stash}

Stash 覆写文件是一份 YAML。可以组合使用下列顶层键；未声明的键不覆盖现有配置，`arguments` 只用于生成当前覆写的参数表单：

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

无段头行的文件，顶层含有 `http`、`script-providers`、`cron`、`rules`、`tiles`、`dns`、`hosts` 之一时，生效为 Stash 覆写；`tiles` 仅供应用界面使用，模块忽略。

## <span class="concord-new-field">`arguments` / `http` / `cron` / `rule-providers` / `script-providers` / `dns` / `hosts` / `rules` / `tiles`</span> {#top-level}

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

`rules` 是列表；未声明的键不覆盖现有配置。

- [覆写参数](arguments.md)：`arguments` 参数声明、YAML 锚点与合并键
- HTTP 引擎：`http` 含主机、重写、mock 与脚本，见 [mitm](mitm.md)、[force-http-engine](force-http-engine.md)、[url-rewrite](url-rewrite.md)、[header-rewrite](header-rewrite.md)、[body-rewrite](body-rewrite.md)、[mock](mock.md)、[script](script.md)
- [定时任务](cron.md)：`cron` 定时脚本
- [管理脚本](script-providers.md)：[`script-providers`](script-providers.md#script-providers) 脚本来源
- [规则](rules.md)：`rules` 规则行
- [规则集](rule-providers.md)：[`rule-providers`](rule-providers.md#rule-providers) 规则集声明
- [DNS 服务](dns.md)：`dns` DNS 列表
- [Hosts](hosts.md)：[`hosts`](hosts.md#hosts) 域名解析
