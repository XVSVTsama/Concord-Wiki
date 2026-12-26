---
description: "Concord MITM 模块：Surge、Loon、Quantumult X、Stash 四种格式的识别、合并顺序与 module-policy。"
---

# 模块 {#index}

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

`mitm.modules` 数组列出要加载的模块。Concord 能读取 Surge、Loon、Quantumult X 和 Stash 四种模块格式；单个模块的内容来自 `path` 或 `text`，两者取其一。

## Surge {#format-surge}

```text
#!name=example
[MITM]
hostname = %APPEND% *.example.com
```

Surge 模块通常是 `.sgmodule` 文件，采用分段文本格式，可用 `#!arguments` 声明参数。详细说明见[Surge 模块](surge/index.md)。

## Loon {#format-loon}

```text
[Rewrite]
```

Loon 插件在 Surge 风格的段之外，还增加了 `[Rewrite]`、`[Argument]` 以及新式规则行。详细说明见[Loon 插件](loon/index.md)。

## Quantumult X {#format-quantumult-x}

```text
[rewrite_local]
```

Quantumult X 片段既可以包含不带段头的裸行，也可以包含 `[rewrite_local]` 等分段。详细说明见[Quantumult X 片段](quantumult-x/index.md)。

## Stash {#format-stash}

```text
http:
```

Stash 模块使用 `.stoverride` 的 YAML 覆写格式，见[Stash 覆写](stash/index.md)。格式由内容特征判断，具体规则见[格式识别](recognition.md#recognition)。

## name {#name}

```yaml
modules:
  - name: example
    path: example.sgmodule
```

模块名称，字符串，默认为空，在所有模块中必须唯一。如果后出现的模块与已有名称重复，该模块不会生效。

## path {#path}

模块文件路径，字符串，无默认值，相对于主目录下的 `mitm/` 目录解析。

## text {#text}

```yaml
modules:
  - name: inline-example
    text: |
      [MITM]
      hostname = %APPEND% *.example.com
```

直接写在配置中的模块全文，字符串，无默认值。与 `path` 同时出现时以 `text` 的内容为准。

## enabled {#enabled}

```yaml
modules:
  - name: example
    path: example.sgmodule
    enabled: false
```

是否启用该模块，布尔值，默认 `true`。设为 `false` 后模块仍会被读取，但内容不会合并到生效配置里，它引用到的远程文件也不会被下载。

## arguments {#arguments}

```{.yaml linenums="1"}
mitm:
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        host: api.example.com
        on: true
```

传给模块的参数表，映射，默认为空；键是参数名，值是该参数对应的取值。

### 标量值 {#arguments-scalars}

所有值都会先转成文本再交给模块；YAML 中的布尔值、数字等标量也按其文本写法转换。

### null {#arguments-null}

某个参数的值为 `null` 时，传入的是空字符串。

### 参数类型 {#arguments-type}

参数最终按什么类型解释由模块自身的声明决定，具体见各格式说明。

### 未给出的已声明参数 {#arguments-default}

模块已经声明但这里没有提供的参数，会回退到模块声明的默认值。

## attachments {#attachments}

```yaml
modules:
  - name: example
    path: example.sgmodule
    attachments:
      clean.js: clean.js
```

把模块中引用的相对路径映射到资源目录里的实际文件，默认为空。键是模块里书写的相对路径，值是该文件位于主目录下 `mitm/resources/` 中的文件名。

### 相对路径引用 {#attachments-references}

脚本文件、Map Local 数据文件、jq 文件和规则集文件等相对路径引用都会通过这张表找到实际文件。

### URL 引用 {#attachments-url-references}

以 `http://` 或 `https://` 开头的 URL 引用由内核自动抓取，说明见[远程文件](merge-order.md#remote-files-ready)。

## module-policy {#module-policy}

```{.yaml linenums="1"}
mitm:
  module-policy:
    Proxy: 节点组名
```

`module-policy` 位于 `mitm` 下，作用范围是全部模块。它建立模块策略名到配置出站名的对应关系，默认为空。

### 已映射的名字 {#module-policy-mapped}

模块规则中出现的策略名如果在这里有映射，就使用映射后的出站。

### 未映射的名字 {#module-policy-unmapped}

没有映射项的名字会直接当作同名出站；若配置中也不存在该出站，引用它的规则会被丢弃。

### 内建策略 {#module-policy-builtins}

`DIRECT`、`REJECT`、`REJECT-DROP`、`REJECT-NO-DROP`、`REJECT-TINYGIF`、`REJECT-IMG`、`REJECT-DICT`、`REJECT-ARRAY`、`REJECT-200`、`REJECT-VIDEO` 这些内建策略直接生效，不经过 `module-policy` 映射。

## module-language {#module-language}

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

`module-language` 位于 `mitm` 下，对所有模块生效，字符串，默认为空。模块需求表达式中的 `LANGUAGE` 变量读取这里设置的值，写法见[需求表达式](requirement.md#requirement)。

- [`.sgmodule` / `[Rewrite]` / `[rewrite_local]` / `.stoverride`](recognition.md)
- [注释与 #! 键](meta.md)
- [`#!requirement`](requirement.md)
- [`modules`](merge-order.md)
