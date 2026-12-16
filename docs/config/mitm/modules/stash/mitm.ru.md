# <span class="concord-new-title">mitm</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http-mitm}

Один расшифровываемый хост на элемент, допустим подстановочный `*`, без порта — 443; без него хосты в список расшифровки не добавляются:

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
    - "-ads.example.com"
```

Записи попадают в список MITM `hostname` профиля; совпавший HTTPS расшифровывается в HTTP-движок, где перезаписи, `mock` и `script` действуют на его запросы и ответы, а открытый HTTP от этого списка не зависит.

## <span class="concord-new-title">`*.example.com:*`</span> {#mitm-host-all-ports}

Порт `*` — все порты; конкретный порт расшифровывается только он.

## <span class="concord-new-title">`-ads.example.com`</span> {#mitm-host-exclusion}

Префикс `-` — исключающая запись; этот хост не расшифровывается.
