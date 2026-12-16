---
description: "Concord MITM 模块：Surge、Loon、Quantumult X、Stash 四种格式的识别、合并顺序与 module-policy。"
---

# <span class="concord-new-title">模块</span> <span class="concord-new-badge">✦ Concord 新增</span> {#index}

Concord 直接读取四种模块格式。模块列入配置的 `mitm.modules` 后生效，
不需要先转换成 Concord 的配置语法。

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

`modules` 每项是一个模块，字段如下：

| 名称 | 类型/取值 | 默认 | 说明 |
|---|---|---|---|
| `name` | 字符串 | 空 | 模块名，模块间唯一 |
| `path` | 字符串 | 无 | 模块文件路径，相对主目录下的 `mitm/` 目录 |
| `text` | 字符串 | 无 | 模块全文，与 `path` 二选一 |
| `arguments` | 映射 | 空 | 传给模块的参数值 |
| `attachments` | 映射 | 空 | 模块引用的相对路径到资源目录中文件的映射 |
| `enabled` | 布尔 | `true` | 关闭时模块不生效 |

## <span class="concord-new-field">name</span> {#name}

模块名，默认为空。模块间唯一：重名时先出现的保留，
后出现的重名模块不生效。

```{.yaml linenums="1"}
mitm:
  modules:
    - name: example
      path: example.sgmodule
```

## <span class="concord-new-field">path</span> {#path}

模块文件路径，相对主目录下的 `mitm/` 目录。无默认值。

文件读不到时该模块不生效，配置照常加载。

## <span class="concord-new-field">text</span> {#text}

模块全文，直接写在配置里。无默认值。

与 `path` 二选一；两者都给时以 `text` 为准，不读 `path` 的文件。
两者都不给时该模块不生效。

```{.yaml linenums="1"}
mitm:
  modules:
    - name: inline-example
      text: |
        [MITM]
        hostname = %APPEND% *.example.com
```

## <span class="concord-new-field">arguments</span> {#arguments}

模块参数，默认为空。键是参数名，值是给该参数的值。

值按文本读：YAML 里的布尔、数字等标量先转成文本，
`null` 读作空串。参数的类型由模块自己的声明决定，
见各格式页。模块未声明的参数名不填入任何行；
声明了但这里没给的参数取声明的缺省值。

```{.yaml linenums="1"}
mitm:
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        host: api.example.com
        on: true
```

## <span class="concord-new-field">attachments</span> {#attachments}

模块引用的相对路径到资源目录中文件的映射，默认为空。
键是模块里写的相对路径，值是主目录下 `mitm/resources/` 中的文件名。

脚本、Map Local 文件、jq 文件、规则集等引用相对路径时，
靠这个映射找到实际文件。相对路径没有对应映射时，引用它的行不生效。
引用写成 `http://`/`https://` URL 时不走映射，见下文「远程文件」。

## <span class="concord-new-field">enabled</span> {#enabled}

是否启用，默认开启（`true`）。

关闭（`false`）时模块只被读取以保留其文件：
不生效，也不抓取它引用的远程文件。

## <span class="concord-new-field">module-policy</span> {#module-policy}

模块策略名到配置出站名的映射，默认为空。

模块规则里的策略名先在这里查：映射到的名字是配置中的出站名。
未映射的名字按同名出站取；找不到出站的模块规则被略去，
其余规则照常。`DIRECT` 与 `REJECT` 等内建策略不经映射。

```{.yaml linenums="1"}
mitm:
  module-policy:
    Proxy: 节点组名
```

## <span class="concord-new-field">module-language</span> {#module-language}

模块需求判定读取的语言，默认为空。只影响需求表达式的 `LANGUAGE` 变量，
见下文「需求表达式」。

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

## 格式识别 {#recognition}

格式按内容识别，不看文件名：

| 识别为 | 条件 |
|---|---|
| Stash | 没有形如 `[…]` 的行、能按 YAML 读，且顶层含 `http`、`script-providers`、`cron`、`rules`、`tiles`、`dns`、`hosts` 之一 |
| Loon | 出现 `[Rewrite]`、`[Argument]`、`[Remote Rule]`、`[Plugin]` 之一 |
| Quantumult X | 出现 `[rewrite_local]`、`[filter_local]`、`[task_local]`、`[rewrite_remote]`、`[filter_remote]`、`[server_remote]` 之一，或第一个段之前有可识别的 Quantumult X 裸行 |
| Surge | 其余段式文本的缺省 |

Loon 与 Quantumult X 两类标记都有时，以最后出现的为准。

识别结果只定格式，不关门：段式文本按段名读行。
Surge 的段在 Loon 插件里同样生效，`[MITM]` 在 Quantumult X 片段里同样生效；
各格式页的别名键同样按段读，不限识别结果。
段名与 `键 = 值` 的键不区分大小写。
段外的裸行只在第一个段之前读。

## 注释与展示键 {#meta}

段式文本的空行忽略。`#`、`;`、`//` 开头的行是注释，忽略；
`#!` 开头的行是声明，见下表与各格式页。

| 键 | 说明 |
|---|---|
| `#!name` | 模块名，只作展示 |
| `#!desc` | 说明，只作展示 |
| `#!author` | 作者，只作展示 |
| `#!icon` | 图标，只作展示 |
| `#!homepage` | 主页，只作展示 |
| `#!category` | 分类，只作展示 |
| `#!system` | 适用系统，只作展示，不使模块失效 |
| `#!arguments-desc` | 参数说明，只作展示 |
| `#!tag` | Loon 的分类，`#!category` 未给时作分类，只作展示 |

展示键取首个非空值，值中的 `\n` 读作换行。未列出的 `#!` 键忽略。

## 需求表达式 {#requirement}

`#!requirement` 是需求表达式。不成立或读不懂时，整个模块不生效；
`#!system` 不参与判定。

```text
#!requirement=SYSTEM == 'iOS' && CORE_VERSION >= 20
```

表达式可用：

| 类别 | 写法 |
|---|---|
| 逻辑 | `&&`/`AND`、`\|\|`/`OR`、`!`/`NOT`、括号 |
| 比较 | `=`、`==`、`!=`、`<>`、`>`、`<`、`>=`、`=>`、`<=`、`=<` |
| 字符串 | `BEGINSWITH`、`CONTAINS`、`ENDSWITH`、`LIKE`（`*`、`?` 通配）、`MATCHES`（正则，整串匹配） |

变量取值如下。未知变量使表达式读不懂。

| 变量 | 取值 |
|---|---|
| `SYSTEM` | `macOS`、`iOS`、`tvOS`，其他系统为空串 |
| `LANGUAGE` | `module-language` 的值 |
| `CORE_VERSION` | 按 `6010000` 判定 |
| `SYSTEM_VERSION`、`DEVICE_MODEL`、`DEVICE_NAME` | 空串 |

### 单行需求 {#line-requirement}

单行也可带需求，只决定该行是否生效：

| 写法 | 说明 |
|---|---|
| `#!REQUIREMENT <表达式> <行>` | 行首形式；表达式含空格时用双引号括起 |
| `<行> #!REQUIREMENT <表达式>` | 行尾形式，也可写 ` //!REQUIREMENT <表达式>` |
| `<行> #!IOS-ONLY` | 只在 iOS 生效；`#!MACOS-ONLY`、`#!TVOS-ONLY` 同理，系统标记也可写 `//!` 开头 |

不成立或读不懂的行不生效，其余行照常。

## 合并顺序 {#merge-order}

模块与配置自身内容合并时，位置如下。模块之间一律按 `modules` 的顺序。

| 内容 | 位置 |
|---|---|
| 模块规则 | 配置自身规则之前；模块的规则集成为规则提供者 |
| `hostname` 的 `%INSERT%` 行 | 配置 `hostname` 之后、其他模块的追加行之前 |
| `hostname` 的 `%APPEND%` 行与不带标记的行 | 配置 `hostname` 与全部 `%INSERT%` 行之后 |
| `hostname-disabled`、`client-source-address`、免校验主机 | 跟在配置对应列表之后 |
| 重写行、Map Local、脚本行 | 配置自身行之后 |
| DNS 列表（`nameserver` 等） | 按模块行上的标记排在配置列表之前、之后，或替换它，见各格式页 |
| `nameserver-policy`、`hosts` 条目 | 同域名覆盖配置条目，模块间后者覆盖前者 |

任一模块开启 `h2` 时，合并结果的 `h2` 开启。

读不懂的模块不生效，配置照常加载。模块中读不懂或不读的行
只影响该行，不影响模块其余行。

## 远程文件 {#remote-files}

模块引用的远程文件（脚本、Map Local 文件、jq 文件等）
经核心在后台抓取，保存在 `mitm/resources/` 下以内容命名的文件中。

- 文件未就绪的行在就绪后生效；
- 抓取失败保留先前保存的文件；
- 至多四个模块同时抓取；
- MITM 关闭时不抓取，也没有定时重抓。
