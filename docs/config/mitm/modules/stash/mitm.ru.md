# <span class="concord-new-title">mitm</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http-mitm}

Каждая запись — один хост для расшифровки. Без порта имеется в
виду 443:

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
    - "-ads.example.com"
```

Тип: список, каждая запись — одна строка хоста, допустимы подстановочные знаки `*`. Опущен: хосты не присоединяются к списку расшифровки.

## <span class="concord-new-title">`*.example.com`</span> {#mitm-host}

```yaml
http:
  mitm:
    - "*.example.com"
```

## <span class="concord-new-title">`*.example.com:*`</span> {#mitm-host-all-ports}

```yaml
http:
  mitm:
    - "*.example.com:*"
```

Все порты.

## <span class="concord-new-title">`*.example.com:8443`</span> {#mitm-host-port}

```yaml
http:
  mitm:
    - "*.example.com:8443"
```

Только этот порт.

## <span class="concord-new-title">`-ads.example.com`</span> {#mitm-host-exclusion}

```yaml
http:
  mitm:
    - "-ads.example.com"
```

Префикс `-` — запись-исключение; этот хост не расшифровывается.

## <span class="concord-new-title">`hostname`</span> {#mitm-hostname}

```yaml
http:
  mitm:
    - "*.example.com"
```

Записи присоединяются к списку `hostname` MITM профиля.

## <span class="concord-new-title">Совпадающий HTTPS</span> {#mitm-matched-https}

```yaml
http:
  mitm:
    - "*.example.com"
```

Совпадающий HTTPS расшифровывается и передаётся HTTP-движку. Перезаписи, `mock` и `script` ниже действуют на его запросы и ответы.

## <span class="concord-new-title">Открытый HTTP</span> {#mitm-plain-http}

```yaml
http:
  force-http-engine:
    - "plain.example.net"
```

Открытый HTTP от этого списка не зависит.
