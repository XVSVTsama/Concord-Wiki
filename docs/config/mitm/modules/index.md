---
description: "Concord MITM 模块：Surge、Loon、Quantumult X、Stash 四种格式的识别、合并顺序与 module-policy。"
---

# <span class="concord-new-title">模块</span> <span class="concord-new-badge">✦ Concord 新增</span> {#index}

`mitm.modules` 列出模块。Concord 读取 Surge、Loon、
Quantumult X 与 Stash 四种格式的模块。

`path` 示例：

```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: example
      path: example.sgmodule
```

`text` 示例：

```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: inline-example
      text: |
        [MITM]
        hostname = %APPEND% *.example.com
```

`path` 与 `text` 二选一。

## <span class="concord-new-title">四种格式</span> {#formats}

### <span class="concord-new-field">Surge</span> {#format-surge}

`.sgmodule`，段式文本，`#!arguments` 声明参数。[Surge 模块](surge/index.md)

```text
#!name=example
[MITM]
hostname = %APPEND% *.example.com
```

### <span class="concord-new-field">Loon</span> {#format-loon}

插件：Surge 段之外还有 `[Rewrite]`、`[Argument]` 与新式行。[Loon 插件](loon/index.md)

```text
[Rewrite]
```

### <span class="concord-new-field">Quantumult X</span> {#format-quantumult-x}

片段：裸行与 `[rewrite_local]` 等段。[Quantumult X 片段](quantumult-x/index.md)

```text
[rewrite_local]
```

### <span class="concord-new-field">Stash</span> {#format-stash}

`.stoverride`，YAML 覆写。[Stash 覆写](stash/index.md)

```text
http:
```

格式按内容识别，见[格式识别](#recognition)。

## <span class="concord-new-field">name</span> {#name}

模块名，字符串，默认为空，模块间唯一。

```yaml
modules:
  - name: example
    path: example.sgmodule
```

## <span class="concord-new-field">path</span> {#path}

模块文件路径，字符串，无默认值，相对主目录下的 `mitm/` 目录。

```yaml
modules:
  - name: example
    path: example.sgmodule
```

## <span class="concord-new-field">text</span> {#text}

模块全文，字符串，无默认值，直接写在配置里，例子见页首。

```yaml
modules:
  - name: inline-example
    text: |
      [MITM]
      hostname = %APPEND% *.example.com
```

与 `path` 二选一；两者都给时以 `text` 为准。

## <span class="concord-new-field">enabled</span> {#enabled}

是否启用，布尔值，默认开启（`true`）。

```yaml
modules:
  - name: example
    path: example.sgmodule
    enabled: false
```

关闭（`false`）时模块内容不合并进来，它引用的远程文件也不抓取。

## <span class="concord-new-field">arguments</span> {#arguments}

传给模块的参数值，映射，默认为空。键是参数名，值是给该参数的值。

```{.yaml linenums="1"}
mitm:
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        host: api.example.com
        on: true
```

### <span class="concord-new-field">标量值</span> {#arguments-scalars}

值以文本形式作为参数值。YAML 里的布尔、数字等标量按其文本形式计。

### <span class="concord-new-field">null</span> {#arguments-null}

`null` 的参数值为空。

### <span class="concord-new-field">参数类型</span> {#arguments-type}

参数的类型由模块自己的声明决定，见各格式页。

### <span class="concord-new-field">未给出的已声明参数</span> {#arguments-default}

未在此给出的已声明参数，取声明的缺省值。

## <span class="concord-new-field">attachments</span> {#attachments}

模块引用的相对路径到资源目录中文件的映射，默认为空。键是模块里写的相对路径，值是主目录下 `mitm/resources/` 中的文件名。

```yaml
modules:
  - name: example
    path: example.sgmodule
    attachments:
      clean.js: clean.js
```

### <span class="concord-new-field">相对路径引用</span> {#attachments-references}

- 脚本
- Map Local 文件
- jq 文件
- 规则集

以上相对路径引用经此映射对应到实际文件。

### <span class="concord-new-field">URL 引用</span> {#attachments-url-references}

`http://`/`https://` URL 引用见[远程文件](#remote-files)。

## <span class="concord-new-field">module-policy</span> {#module-policy}

`module-policy` 写在 `mitm` 下，对全部模块起作用。模块策略名到配置出站名的映射，默认为空。

```{.yaml linenums="1"}
mitm:
  module-policy:
    Proxy: 节点组名
```

### <span class="concord-new-field">已映射的名字</span> {#module-policy-mapped}

模块规则里的策略名经此映射对应到配置中的出站名。

### <span class="concord-new-field">未映射的名字</span> {#module-policy-unmapped}

未映射的名字对应同名出站。

### <span class="concord-new-field">内建策略</span> {#module-policy-builtins}

- `DIRECT`
- `REJECT`

以上内建策略不经映射。

## <span class="concord-new-field">module-language</span> {#module-language}

`module-language` 写在 `mitm` 下，对全部模块起作用。
字符串，默认为空。需求表达式的 `LANGUAGE` 变量取此值，
见[需求表达式](#requirement)。

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

## <span class="concord-new-field">格式识别</span> {#recognition}

格式按内容识别：

### <span class="concord-new-field">Stash</span> {#recognition-stash}

```text
http:
```

没有形如 `[…]` 的行、能按 YAML 读，且顶层含以下任一键：

- `http`
- `script-providers`
- `cron`
- `rules`
- `tiles`
- `dns`
- `hosts`

### <span class="concord-new-field">Loon</span> {#recognition-loon}

```text
[Rewrite]
```

出现以下任一段：

- `[Rewrite]`
- `[Argument]`
- `[Remote Rule]`
- `[Plugin]`

### <span class="concord-new-field">Quantumult X</span> {#recognition-quantumult-x}

```text
[rewrite_local]
```

出现以下任一段：

- `[rewrite_local]`
- `[filter_local]`
- `[task_local]`
- `[rewrite_remote]`
- `[filter_remote]`
- `[server_remote]`

或第一个段之前有可识别的 Quantumult X 裸行。

### <span class="concord-new-field">Surge</span> {#recognition-surge}

```text
[MITM]
```

其余段式文本的缺省。

### <span class="concord-new-field">跨格式的段</span> {#recognition-cross-format}

Surge 的段在 Loon 插件里同样生效。`[MITM]` 在 Quantumult X 片段里同样生效。

## <span class="concord-new-field">注释与 `#!` 键</span> {#meta}

段式文本中，空行不产生条目。

### <span class="concord-new-field">注释行</span> {#meta-comments}

```text
# …

; …
// …
```

以 `#`、`;`、`//` 开头的行是注释。

### <span class="concord-new-field">#! 声明行</span> {#meta-declarations}

```text
#!name=example
```

以 `#!` 开头的行是声明，见下与各格式页。

### <span class="concord-new-field">#!name=example</span> {#meta-name}

模块名。

```text
#!name=example
```

### <span class="concord-new-field">#!desc=example</span> {#meta-desc}

说明。

```text
#!desc=example
```

### <span class="concord-new-field">#!author=example</span> {#meta-author}

作者。

```text
#!author=example
```

### <span class="concord-new-field">#!icon=https://example.com/icon.png</span> {#meta-icon}

图标。

```text
#!icon=https://example.com/icon.png
```

### <span class="concord-new-field">#!homepage=https://example.com/</span> {#meta-homepage}

主页。

```text
#!homepage=https://example.com/
```

### <span class="concord-new-field">#!category=example</span> {#meta-category}

分类。

```text
#!category=example
```

### <span class="concord-new-field">#!arguments-desc=example</span> {#meta-arguments-desc}

参数说明。

```text
#!arguments-desc=example
```

### <span class="concord-new-field">#!system=iOS</span> {#meta-system}

适用系统

```text
#!system=iOS
```

### <span class="concord-new-field">#!tag=example</span> {#meta-tag}

Loon 的分类，`#!category` 未给时作分类

```text
#!tag=example
```

### <span class="concord-new-field">键的值</span> {#meta-values}

这些键以首个非空值为其值。值中的 `\n` 为换行。

## <span class="concord-new-field">需求表达式</span> {#requirement}

`#!requirement` 是需求表达式。

```text
#!requirement=SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### <span class="concord-new-field">条件成立</span> {#requirement-true}

条件成立时模块保留。

### <span class="concord-new-field">条件不成立</span> {#requirement-false}

条件不成立时，整个模块被跳过。

表达式语法：

### <span class="concord-new-field">&&</span> {#requirement-op-0}

逻辑运算符。

```text
SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### <span class="concord-new-field">AND</span> {#requirement-op-1}

逻辑运算符。

```text
SYSTEM == 'iOS' AND CORE_VERSION >= 20
```

### <span class="concord-new-field">||</span> {#requirement-op-2}

逻辑运算符。

```text
SYSTEM == 'iOS' || SYSTEM == 'macOS'
```

### <span class="concord-new-field">OR</span> {#requirement-op-3}

逻辑运算符。

```text
SYSTEM == 'iOS' OR SYSTEM == 'macOS'
```

### <span class="concord-new-field">!</span> {#requirement-op-4}

逻辑运算符。

```text
!(SYSTEM == 'iOS')
```

### <span class="concord-new-field">NOT</span> {#requirement-op-5}

逻辑运算符。

```text
NOT (SYSTEM == 'iOS')
```

### <span class="concord-new-field">()</span> {#requirement-op-6}

逻辑运算符。

```text
(SYSTEM == 'iOS')
```

### <span class="concord-new-field">=</span> {#requirement-op-7}

比较运算符。

```text
SYSTEM = 'iOS'
```

### <span class="concord-new-field">==</span> {#requirement-op-8}

比较运算符。

```text
SYSTEM == 'iOS'
```

### <span class="concord-new-field">!=</span> {#requirement-op-9}

比较运算符。

```text
SYSTEM != 'iOS'
```

### <span class="concord-new-field">&lt;&gt;</span> {#requirement-op-10}

比较运算符。

```text
SYSTEM <> 'iOS'
```

### <span class="concord-new-field">&gt;</span> {#requirement-op-11}

比较运算符。

```text
CORE_VERSION > 20
```

### <span class="concord-new-field">&lt;</span> {#requirement-op-12}

比较运算符。

```text
CORE_VERSION < 20
```

### <span class="concord-new-field">&gt;=</span> {#requirement-op-13}

比较运算符。

```text
CORE_VERSION >= 20
```

### <span class="concord-new-field">=&gt;</span> {#requirement-op-14}

比较运算符。

```text
CORE_VERSION => 20
```

### <span class="concord-new-field">&lt;=</span> {#requirement-op-15}

比较运算符。

```text
CORE_VERSION <= 20
```

### <span class="concord-new-field">=&lt;</span> {#requirement-op-16}

比较运算符。

```text
CORE_VERSION =< 20
```

### <span class="concord-new-field">BEGINSWITH</span> {#requirement-op-17}

字符串运算符。

```text
LANGUAGE BEGINSWITH 'zh'
```

### <span class="concord-new-field">CONTAINS</span> {#requirement-op-18}

字符串运算符。

```text
LANGUAGE CONTAINS 'Hans'
```

### <span class="concord-new-field">ENDSWITH</span> {#requirement-op-19}

字符串运算符。

```text
LANGUAGE ENDSWITH 'Hans'
```

### <span class="concord-new-field">LIKE</span> {#requirement-op-20}

字符串运算符。`*`、`?` 为通配。

```text
LANGUAGE LIKE 'zh*'
```

### <span class="concord-new-field">MATCHES</span> {#requirement-op-21}

字符串运算符。正则，整串匹配。

```text
LANGUAGE MATCHES 'zh.*'
```

变量在比较中的取值如下。

### <span class="concord-new-field">SYSTEM</span> {#system}

```text
SYSTEM == 'iOS'
```

在以下系统上为相应系统名：

- macOS
- iOS
- tvOS

其他系统上与这三个系统名的相等比较均不成立。

### <span class="concord-new-field">LANGUAGE</span> {#language}

`module-language` 的值

```text
LANGUAGE == 'zh-Hans'
```

### <span class="concord-new-field">CORE_VERSION</span> {#core-version}

参与数值比较，比较结果参与决定模块或行是否保留

```text
CORE_VERSION >= 20
```

### <span class="concord-new-field">SYSTEM_VERSION</span> {#system-version}

与非空字符串的相等比较均不成立

```text
SYSTEM_VERSION == '17'
```

### <span class="concord-new-field">DEVICE_MODEL</span> {#device-model}

与非空字符串的相等比较均不成立

```text
DEVICE_MODEL == 'example'
```

### <span class="concord-new-field">DEVICE_NAME</span> {#device-name}

与非空字符串的相等比较均不成立

```text
DEVICE_NAME == 'example'
```

### <span class="concord-new-field">单行需求</span> {#line-requirement}

单行需求决定该行是否保留：条件成立时保留，条件不成立时跳过。

#### <span class="concord-new-field">#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com</span> {#line-requirement-0}

行首形式；表达式含空格时以双引号括起

```text
#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com
```

#### <span class="concord-new-field">hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'</span> {#line-requirement-1}

行尾形式，也可写 ` //!REQUIREMENT SYSTEM == 'iOS'`

```text
hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'
```

#### <span class="concord-new-field">hostname = %APPEND% *.example.com #!IOS-ONLY</span> {#line-requirement-2}

只在 iOS 保留；`#!MACOS-ONLY`、`#!TVOS-ONLY` 同理，系统标记也可写 `//!` 开头

```text
hostname = %APPEND% *.example.com #!IOS-ONLY
hostname = %APPEND% *.example.com #!MACOS-ONLY
hostname = %APPEND% *.example.com #!TVOS-ONLY
```

## <span class="concord-new-field">合并顺序</span> {#merge-order}

合并结果中，模块之间按 `modules` 的顺序。
模块内容与配置自身内容的最终位置关系如下：

- 模块规则排在配置自身规则之前；模块的规则集在合并结果中为规则提供者。
- `hostname` 的 `%INSERT%` 行跟在配置 `hostname` 之后、
  其他模块的追加行之前。
- `hostname` 的 `%APPEND%` 行与不带标记的行跟在配置 `hostname`
  与全部 `%INSERT%` 行之后。
- `hostname-disabled`、`client-source-address`、免校验主机
  跟在配置对应列表之后。
- 重写行、Map Local、脚本行跟在配置自身行之后。
- `nameserver-policy`、`hosts` 条目同域名覆盖配置条目，
  模块间后者覆盖前者。
- DNS 列表（`nameserver` 等）排在配置列表之前、之后，
  或替换它，见各格式页。

任一模块开启 `h2` 时，合并结果的 `h2` 开启。

## <span class="concord-new-field">远程文件</span> {#remote-files}

模块引用的远程文件包括：

- 脚本
- Map Local 文件
- jq 文件

### <span class="concord-new-field">就绪后</span> {#remote-files-ready}

远程文件就绪后，引用它的行生效。

### <span class="concord-new-field">MITM 关闭时</span> {#remote-files-mitm-off}

MITM 关闭时不抓取远程文件。
