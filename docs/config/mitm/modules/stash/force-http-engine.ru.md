# <span class="concord-new-title">force-http-engine</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http-force-http-engine}

Каждая запись — один хост, как `force-http-engine-hosts` в
`[General]` Surge. Совпадающий открытый HTTP идёт через
HTTP-движок, а его TLS не расшифровывается:

```yaml
http:
  force-http-engine:
    - "plain.example.net"
    - "*:4480"
```

Тип: список, каждая запись — одна строка хоста, допустимы порты и подстановочные знаки `*`. Опущен: хосты не присоединяются к этому списку.

## <span class="concord-new-title">`mitm`</span> {#force-vs-mitm}

```yaml
http:
  mitm:
    - "*.example.com"
```

## <span class="concord-new-title">Разделение `force-http-engine`</span> {#force-division}

```yaml
http:
  force-http-engine:
    - "plain.example.net"
```

`force-http-engine` определяет, какие соединения открытого HTTP входят в HTTP-движок, чтобы на них действовали перезаписи и скрипты. Разделение — по протоколу.
