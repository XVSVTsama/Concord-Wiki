---
description: "Concord MITM 模块：Surge、Loon、Quantumult X、Stash 四种格式的识别、合并顺序与 module-policy。"
---

# <span class="concord-new-title">模块</span> <span class="concord-new-badge">✦ Concord 新增</span> {#index}

```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: example
      path: example.sgmodule
```

```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: inline-example
      text: |
        [MITM]
        hostname = %APPEND% *.example.com
```

`mitm.modules` 列出模块。Concord 读取 Surge、Loon、Quantumult X 与 Stash 四种格式的模块。`path` 与 `text` 二选一。

## <span class="concord-new-field">Surge</span> {#format-surge}

```text
#!name=example
[MITM]
hostname = %APPEND% *.example.com
```

`.sgmodule`，段式文本，`#!arguments` 声明参数。[Surge 模块](surge/index.md)

## <span class="concord-new-field">Loon</span> {#format-loon}

```text
[Rewrite]
```

插件：Surge 段之外还有 `[Rewrite]`、`[Argument]` 与新式行。[Loon 插件](loon/index.md)

## <span class="concord-new-field">Quantumult X</span> {#format-quantumult-x}

```text
[rewrite_local]
```

片段：裸行与 `[rewrite_local]` 等段。[Quantumult X 片段](quantumult-x/index.md)

## <span class="concord-new-field">Stash</span> {#format-stash}

```text
http:
```

`.stoverride`，YAML 覆写。[Stash 覆写](stash/index.md)。格式按内容识别，见[格式识别](recognition.md#recognition)。

## <span class="concord-new-field">name</span> {#name}

```yaml
modules:
  - name: example
    path: example.sgmodule
```

模块名，字符串，默认为空，模块间唯一。

## <span class="concord-new-field">path</span> {#path}

模块文件路径，字符串，无默认值，相对主目录下的 `mitm/` 目录。

## <span class="concord-new-field">text</span> {#text}

```yaml
modules:
  - name: inline-example
    text: |
      [MITM]
      hostname = %APPEND% *.example.com
```

模块全文，字符串，无默认值，直接写在配置里。与 `path` 二选一；两者都给时以 `text` 为准。

## <span class="concord-new-field">enabled</span> {#enabled}

```yaml
modules:
  - name: example
    path: example.sgmodule
    enabled: false
```

是否启用，布尔值，默认开启（`true`）。关闭（`false`）时模块内容不合并进来，它引用的远程文件也不抓取。

## <span class="concord-new-field">arguments</span> {#arguments}

```{.yaml linenums="1"}
mitm:
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        host: api.example.com
        on: true
```

传给模块的参数值，映射，默认为空。键是参数名，值是给该参数的值。

### <span class="concord-new-field">标量值</span> {#arguments-scalars}

值以文本形式作为参数值。YAML 里的布尔、数字等标量按其文本形式计。

### <span class="concord-new-field">null</span> {#arguments-null}

`null` 的参数值为空。

### <span class="concord-new-field">参数类型</span> {#arguments-type}

参数的类型由模块自己的声明决定，见各格式页。

### <span class="concord-new-field">未给出的已声明参数</span> {#arguments-default}

未在此给出的已声明参数，取声明的缺省值。

## <span class="concord-new-field">attachments</span> {#attachments}

```yaml
modules:
  - name: example
    path: example.sgmodule
    attachments:
      clean.js: clean.js
```

模块引用的相对路径到资源目录中文件的映射，默认为空。键是模块里写的相对路径，值是主目录下 `mitm/resources/` 中的文件名。

### <span class="concord-new-field">相对路径引用</span> {#attachments-references}

脚本、Map Local 文件、jq 文件、规则集以上相对路径引用经此映射对应到实际文件。

### <span class="concord-new-field">URL 引用</span> {#attachments-url-references}

`http://`/`https://` URL 引用见[远程文件](merge-order.md#remote-files-ready)。

## <span class="concord-new-field">module-policy</span> {#module-policy}

```{.yaml linenums="1"}
mitm:
  module-policy:
    Proxy: 节点组名
```

`module-policy` 写在 `mitm` 下，对全部模块起作用。模块策略名到配置出站名的映射，默认为空。

### <span class="concord-new-field">已映射的名字</span> {#module-policy-mapped}

模块规则里的策略名经此映射对应到配置中的出站名。

### <span class="concord-new-field">未映射的名字</span> {#module-policy-unmapped}

未映射的名字对应同名出站。

### <span class="concord-new-field">内建策略</span> {#module-policy-builtins}

`DIRECT`、`REJECT`、`REJECT-DROP`、`REJECT-NO-DROP`、`REJECT-TINYGIF`、`REJECT-DICT`、`REJECT-ARRAY`、`REJECT-200`。以上内建策略不经映射。

## <span class="concord-new-field">module-language</span> {#module-language}

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

`module-language` 写在 `mitm` 下，对全部模块起作用。字符串，默认为空。需求表达式的 `LANGUAGE` 变量取此值，见[需求表达式](requirement.md#requirement)。

- [`.sgmodule` / `[Rewrite]` / `[rewrite_local]` / `.stoverride`](recognition.md)
- [`#!name` / `#!desc` / `#!author` / `#!icon` / `#!homepage` / `#!category` / `#!arguments-desc` / `#!system` / `#!tag`](meta.md)
- [`#!requirement`](requirement.md)
- [`modules`](merge-order.md)
