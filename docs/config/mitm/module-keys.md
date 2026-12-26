---
description: "Concord MITM：modules、module-policy、decrypt-tls、ca-fingerprint 与 module-language。"
---

# modules

## modules {#modules}

```yaml
modules:
  - name: example
    path: example.sgmodule
```

模块声明列表，默认为空。每个条目的字段、可传参数与策略映射见[模块总览](modules/index.md)。支持读取 Surge、Loon、Quantumult X 与 Stash 四种格式的模块。

## module-policy {#module-policy}

```yaml
module-policy:
  Proxy: 节点组名
```

策略映射表，默认为空。它把模块中写的策略名称翻译成配置文件里已有的出站名称。

## decrypt-tls {#decrypt-tls}

```yaml
decrypt-tls: true
```

布尔值，不写时默认开启；关闭时 HTTPS 原样转发，只处理明文 HTTP。该字段由宿主应用按 CA 信任状态写入。

## ca-fingerprint {#ca-fingerprint}

```yaml
ca-fingerprint: "<fingerprint>"
```

字符串，默认为空。记录宿主验证通过的 CA 指纹；配置后只会用指纹匹配的 CA 解密 TLS。该字段由宿主应用写入。

## module-language {#module-language}

```yaml
module-language: zh-Hans
```

字符串，默认为空。模块中的 `LANGUAGE` 需求变量读取这个值，例如 `zh-Hans`。
