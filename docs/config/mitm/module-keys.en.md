---
description: "Concord MITM: modules, module-policy, decrypt-tls, ca-fingerprint, and module-language."
---

# <span class="concord-new-title">modules / module-policy / decrypt-tls / ca-fingerprint / module-language</span> <span class="concord-new-badge">✦ New in Concord</span>

## <span class="concord-new-field">modules</span> {#modules}

```yaml
modules:
  - name: example
    path: example.sgmodule
```

A list, empty by default. For module declaration, parameters, and policy mapping, see the [module overview](modules/index.md). Surge, Loon, Quantumult X, Stash

## <span class="concord-new-field">module-policy</span> {#module-policy}

```yaml
module-policy:
  Proxy: NodeGroupName
```

A mapping, empty by default. It maps policy names written in modules to outbound names in the configuration.

## <span class="concord-new-field">decrypt-tls</span> {#decrypt-tls}

```yaml
decrypt-tls: true
```

A boolean, unset by default. When off, HTTPS is forwarded as-is and only plaintext HTTP is handled. The host application writes this field according to the CA trust state.

## <span class="concord-new-field">ca-fingerprint</span> {#ca-fingerprint}

```yaml
ca-fingerprint: "<fingerprint>"
```

A string, empty by default. It records the CA fingerprint the host has verified; TLS is decrypted only with this CA. The host application writes this field.

## <span class="concord-new-field">module-language</span> {#module-language}

```yaml
module-language: zh-Hans
```

A string, empty by default. Module requirements are evaluated in this language, such as `zh-Hans`.
