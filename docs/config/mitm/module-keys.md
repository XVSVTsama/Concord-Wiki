---
description: "Concord MITM：modules、module-policy、decrypt-tls、ca-fingerprint 与 module-language。"
---

# <span class="concord-new-title">modules / module-policy / decrypt-tls / ca-fingerprint / module-language</span> <span class="concord-new-badge">✦ Concord 新增</span>

## <span class="concord-new-field">modules</span> {#modules}

```yaml
modules:
  - name: example
    path: example.sgmodule
```

列表，默认为空。模块声明、参数和策略映射见[模块总览](modules/index.md)。Surge、Loon、Quantumult X、Stash

## <span class="concord-new-field">module-policy</span> {#module-policy}

```yaml
module-policy:
  Proxy: 节点组名
```

映射，默认为空。把模块里写的策略名对应到配置中的出站名。

## <span class="concord-new-field">decrypt-tls</span> {#decrypt-tls}

```yaml
decrypt-tls: true
```

布尔值，默认未设置。关闭时 HTTPS 原样转发，只处理明文 HTTP。该字段由宿主应用按 CA 信任状态写入。

## <span class="concord-new-field">ca-fingerprint</span> {#ca-fingerprint}

```yaml
ca-fingerprint: "<fingerprint>"
```

字符串，默认为空。记录宿主已经验证的 CA 指纹，TLS 只用这张 CA 解密。该字段由宿主应用写入。

## <span class="concord-new-field">module-language</span> {#module-language}

```yaml
module-language: zh-Hans
```

字符串，默认为空。模块需求按此语言判定，如 `zh-Hans`。
