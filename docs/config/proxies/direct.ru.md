# DIRECT

Без какого-либо прокси-протокола: TCP и UDP отправляются напрямую.

```{.yaml linenums="1"}
proxies:
- name: "direct"
  type: direct
  ip-version: ipv4
  interface-name: eth0
  routing-mark: 1234
```

[Общие поля](./index.md)

Этот тип не принимает `server` и `port`; версия IP, используемая при разрешении целевого доменного имени, задаётся параметром `ip-version`.
