---
description: "Concord MITM: modules, module-policy, decrypt-tls, ca-fingerprint, and module-language."
---

# modules

## modules {#modules}

```yaml
modules:
  - name: example
    path: example.sgmodule
```

A list of module declarations, empty by default. For the fields of each entry, the parameters it accepts, and policy mapping, see the [module overview](modules/index.md). Modules in Surge, Loon, Quantumult X, and Stash formats are all supported.

## module-policy {#module-policy}

```yaml
module-policy:
  Proxy: 节点组名
```

A policy mapping table, empty by default. It translates policy names written in modules into outbound names already present in the configuration file.

## decrypt-tls {#decrypt-tls}

```yaml
decrypt-tls: true
```

A boolean, enabled by default when omitted; when disabled, HTTPS is forwarded as-is and only plaintext HTTP is handled. The host application writes this field according to the CA trust state.

## ca-fingerprint {#ca-fingerprint}

```yaml
ca-fingerprint: "<fingerprint>"
```

A string, empty by default. Records the fingerprint of a CA verified by the host; once set, TLS is decrypted only with a CA whose fingerprint matches. The host application writes this field.

## module-language {#module-language}

```yaml
module-language: zh-Hans
```

A string, empty by default. The `LANGUAGE` requirement variable in modules reads this value, for example `zh-Hans`.
