# Поддерживаемые типы

Значения `nameserver`, `fallback`, `default-nameserver`, `proxy-server-nameserver`, `direct-nameserver` и каждой политики могут использовать формы ниже. После адреса через `#` можно добавлять параметры; см. [дополнительные параметры](./index.md#additional-params).

## UDP

Голый IP, голый домен или `udp://` означают UDP-запрос; порт по умолчанию — 53. Голый домен может нести порт; IPv6-адрес с портом нужно заключать в `[]`.

```{.yaml linenums="1"}
- 223.5.5.5
- dns.example.com
- udp://223.5.5.5
- udp://223.5.5.5:5353
- 2001:4860:4860::8888
- dns.example.com:5353
- udp://[2001:4860:4860::8888]:5353
```

## TCP

Порт по умолчанию — 53.

```{.yaml linenums="1"}
- tcp://8.8.8.8
- tcp://8.8.8.8:5353
```

## DNS over TLS

Порт по умолчанию — 853.

```{.yaml linenums="1"}
- tls://1.1.1.1
- tls://dns.example.com:853
```

## DNS over HTTPS

Порт по умолчанию — 443. Путь записывается как в URL; без пути запрашивается `/`.
Если адрес несёт имя пользователя и пароль (например, `https://user:pass@host/dns-query`), имя пользователя и пароль не отправляются.

```{.yaml linenums="1"}
- https://doh.pub/dns-query
```

## DNS over HTTP

Открытый HTTP. Порт по умолчанию — 80. Путь записывается как в URL; без пути запрашивается `/`.

```{.yaml linenums="1"}
- http://dns.example.com/dns-query
```

## DNS over QUIC

Порт по умолчанию — 853.

```{.yaml linenums="1"}
- quic://dns.adguard.com:784
```

## system

Используется системное разрешение DNS.

```{.yaml linenums="1"}
- system://
- system
```

## dhcp

Разрешается через системный DNS; имя интерфейса после `dhcp://` не привязывает интерфейс.

```{.yaml linenums="1"}
- dhcp://system
- dhcp://en0
```

## rcode

Сразу возвращает указанный код ответа, не отправляя запрос. Если в списке есть любой `rcode://`, этот код ответа возвращается немедленно, без ожидания других серверов.

```{.yaml linenums="1"}
- rcode://success            # нет ошибки
- rcode://format_error       # ошибка формата
- rcode://server_failure     # сбой сервера
- rcode://name_error         # домен не существует
- rcode://not_implemented    # не реализовано
- rcode://refused            # запрос отклонён
```

## tailscale / easytier

```{.yaml linenums="1"}
- ts://tailscale
- et://easytier
```

Это ядро не поддерживает запросы DNS через узлы Tailscale/EasyTier; записи `ts://`, `tailscale://`, `et://` и `easytier://` пропускаются с предупреждением. Если список содержит только такие записи, запросы сразу возвращают REFUSED; если только такие записи содержит `nameserver`, `fallback` также отбрасывается.
