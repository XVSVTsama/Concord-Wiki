# <span class="concord-new-title">force-http-engine</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http-force-http-engine}

Один хост на элемент, запись как `force-http-engine-hosts` в `[General]` Surge, с необязательным портом и подстановочным `*`; без него хосты не добавляются:

```yaml
http:
  force-http-engine:
    - "plain.example.net"
    - "*:4480"
```

Совпавший открытый HTTP попадает в HTTP-движок, где действуют перезаписи и скрипты, а TLS не расшифровывается; разделение с [`mitm`](mitm.md) — по протоколу.
