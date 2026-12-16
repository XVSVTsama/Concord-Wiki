# DNS

Исходящий `dns` перехватывает запросы во внутренний модуль [DNS](../dns/index.md), и все запросы обрабатываются внутри.

```{.yaml linenums="1"}
proxies:
- name: "dns-out"
  type: dns
```

`server`/`port` не нужны. Остальные поля см. в разделе [Общие поля](./index.md).
