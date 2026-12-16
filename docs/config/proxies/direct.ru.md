# DIRECT

Прямое соединение, поддерживает TCP и UDP.

```{.yaml linenums="1"}
proxies:
- name: "direct"
  type: direct
  ip-version: ipv4
  interface-name: eth0
  routing-mark: 1234
```

[Общие поля](./index.md)

`server`/`port` не нужны. `ip-version` определяет версию IP, используемую при разрешении целевых доменных имён.
