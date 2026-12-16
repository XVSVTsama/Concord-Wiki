---
description: "Concord MITM 模块：Surge、Loon、Quantumult X、Stash 四种格式的识别、合并顺序与 module-policy。"
---

# <span class="concord-new-title">模块</span> <span class="concord-new-badge">✦ Concord 新增</span> {#index}

Concord 直接读取四种模块格式，模块经 `mitm.modules` 列入配置后生效：

| 格式 | 文件 | 说明 |
|---|---|---|
| [Surge](surge.md) | `.sgmodule` | 段式文本，`#!arguments` 声明参数 |
| [Loon](loon.md) | 插件 | Surge 段 + `[Rewrite]`/`[Argument]`、新式行 |
| [Quantumult X](quantumult-x.md) | 片段 | 裸行与 `[rewrite_local]` 等段 |
| [Stash](stash.md) | `.stoverride` | YAML 覆写 |


```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        key: value
    - name: inline-example
      text: |
        [MITM]
        hostname = %APPEND% *.example.com
      enabled: true
  module-policy:
    Proxy: 节点组名
```

`modules` 条目字段如下。`path` 与 `text` 无默认值：

- ***`name`*** 模块名，默认为空。模块间唯一，重名模块不生效
- ***`path`*** 模块文件路径，相对主目录下的 `mitm/` 目录
- ***`text`*** 模块全文，与 `path` 二选一。两者都给时以 `text` 为准
- ***`arguments`*** 模块参数，默认为空
- ***`attachments`*** 模块引用的相对路径到资源目录中文件的映射，默认为空
- ***`enabled`*** 默认开启。关闭时模块只被读取以保留其文件，不生效、不抓取远程文件

格式按内容识别，不看文件名。没有形如 `[…]` 的行、能按 YAML 读，
且顶层含 `http`、`script-providers`、`cron`、`rules`、`tiles`、`dns`、
`hosts` 之一的是 Stash。其余按段式文本读，缺省为 Surge；
出现 `[Rewrite]`、`[Argument]`、`[Remote Rule]`、`[Plugin]` 之一识别为 Loon；
出现 `[rewrite_local]`、`[filter_local]`、`[task_local]`、
`[rewrite_remote]`、`[filter_remote]`、`[server_remote]` 之一，
或第一个段之前有可识别的 Quantumult X 裸行，识别为 Quantumult X；
两类标记都有时以最后出现的为准。
段式文本按段名读行，不按识别结果关门：
Surge 的段在 Loon 插件里同样生效，`[MITM]` 在 Quantumult X 片段里同样生效；
各格式页的别名键同样按段读，不限识别结果。
段名与 `键 = 值` 的键不区分大小写。

段式文本的空行与 `#`、`;`、`//` 开头的行忽略。
`#!name`、`#!desc`、`#!author`、`#!icon`、`#!homepage`、`#!category`、
`#!system`、`#!arguments-desc` 只作展示，取首个非空值，值中的 `\n` 读作换行；
`#!system` 不使模块失效。`#!requirement` 是需求表达式，
不成立或读不懂时整个模块不生效。表达式可用 `&&`/`AND`、`||`/`OR`、
`!`/`NOT`、括号与比较 `=`、`==`、`!=`、`<>`、`>`、`<`、`>=`、`=>`、
`<=`、`=<`、`BEGINSWITH`、`CONTAINS`、`ENDSWITH`、`LIKE`（`*`、`?` 通配）、
`MATCHES`（正则，整串匹配）。变量 `SYSTEM` 为 `macOS`、`iOS`、`tvOS`
或空（其他系统），`LANGUAGE` 为 `module-language`，
`CORE_VERSION` 按 `6010000` 判定，
`SYSTEM_VERSION`、`DEVICE_MODEL`、`DEVICE_NAME` 为空串；未知变量读不懂。
单行也可带需求：行首 `#!REQUIREMENT <表达式> <行>`
（表达式含空格时用双引号括起），或行尾 ` #!REQUIREMENT <表达式>`、
` //!REQUIREMENT <表达式>`、` #!IOS-ONLY`、` #!MACOS-ONLY`、` #!TVOS-ONLY`
（系统标记也可写 `//!` 开头）；
不成立或读不懂的行不生效。

  三个列表键的行尾注释写 `#!append` 时排在配置对应列表之后，
  写 `#!replace` 时替换配置对应列表，不写时排在其前。
- ***`hosts`*** 域名到目标或目标列表，目标同 Surge 的 `[Host]`。

模块的规则排在配置自身规则之前，按模块顺序；模块的规则集成为规则提供者。
模块的 MITM 重写行与脚本行跟在配置自身行之后，按模块顺序。

`module-policy` 把模块的策略名映射到配置出站。未映射的名字按同名出站取，
找不到出站的模块规则被略去。读不懂的模块不生效，配置照常加载。

模块引用的远程文件（脚本、Map Local 文件、jq 文件等）经核心在后台抓取，
保存在 `mitm/resources/` 下以内容命名的文件中。文件未就绪的行在就绪后生效，
抓取失败保留先前保存的文件。至多四个模块同时抓取。
MITM 关闭时不抓取，也没有定时重抓。
