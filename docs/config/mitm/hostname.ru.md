---
description: "MITM в Concord: hostname, hostname-disabled, skip-server-cert-verify, skip-server-cert-verify-hostname, client-source-address, auto-quic-block и h2."
---

# <span class="concord-new-title">hostname / hostname-disabled / skip-server-cert-verify / skip-server-cert-verify-hostname / client-source-address / auto-quic-block / h2</span> <span class="concord-new-badge">✦ Новое в Concord</span>

## <span class="concord-new-field">hostname</span> {#hostname}

```{.yaml linenums="1"}
mitm:
  hostname:
    - "*.example.com"
    - "-ads.example.com"
```

Список хостов для расшифровки, по умолчанию пуст. HTTPS-хосты, не записанные сюда, не расшифровываются.

### <span class="concord-new-field">`*.example.com, api.example.com`</span> {#hostname-语法}

```yaml
hostname:
  - "*.example.com, api.example.com"
  - "API.EXAMPLE.COM"
```

Записи, различающиеся только регистром, эквивалентны. Записи-токены не несут порта.

#### <span class="concord-new-field">-</span> {#hostname-exclude}

```yaml
- "-ads.example.com"
```

Исключение.

#### <span class="concord-new-field">:8443</span> {#hostname-port}

```yaml
- "api.example.com:8443"
- "[fd7a::1]:8443"
```

Ограничивает запись этим портом.

#### <span class="concord-new-field">&lt;ip-address&gt;</span> {#hostname-ip-address}

```yaml
- "<ip-address>"
- "-<ip-address>"
```

`<ip-address>` означает серверы, к которым подключаются напрямую по IP-адресу, без имени SNI.

#### <span class="concord-new-field">&lt;ipv4-address&gt;</span> {#hostname-ipv4-address}

```yaml
- "<ipv4-address>"
- "-<ipv4-address>"
```

`<ipv4-address>` означает серверы, к которым подключаются напрямую по IPv4-адресу, без имени SNI.

#### <span class="concord-new-field">&lt;ipv6-address&gt;</span> {#hostname-ipv6-address}

```yaml
- "<ipv6-address>"
- "-<ipv6-address>"
```

`<ipv6-address>` означает серверы, к которым подключаются напрямую по IPv6-адресу, без имени SNI.

#### <span class="concord-new-field">&lt;simple-hostname&gt;</span> {#hostname-simple-hostname}

```yaml
- "<simple-hostname>"
- "-<simple-hostname>"
```

`<simple-hostname>` означает имя без точки.

#### <span class="concord-new-field">api.example.com.</span> {#hostname-trailing-dot}

```yaml
- "api.example.com."
- "api.example.com"
```

Завершающая `.` эквивалентна её отсутствию.

#### <span class="concord-new-field">fd7a::1</span> {#hostname-bare-ipv6}

```yaml
- "fd7a::1"
- "[fd7a::1]:8443"
```

Не ограничивает порт.

## <span class="concord-new-field">hostname-disabled</span> {#hostname-disabled}

Список, по умолчанию пуст.

### <span class="concord-new-field">Записи, одинаковые с hostname</span> {#hostname-disabled-identical}

```yaml
hostname:
  - "*.example.com"
hostname-disabled:
  - "*.example.com"
```

Записи, одинаковые с записью в `hostname`, больше не действуют. Одинаковость включает маркер исключения `-` и порт.

### <span class="concord-new-field">Записи с другой записью</span> {#hostname-disabled-different}

```yaml
hostname:
  - "api.example.com"
hostname-disabled:
  - "*.example.com"
```

Записи `hostname`, записанные иначе и лишь покрываемые записью здесь, продолжают действовать.

## skip-server-cert-verify {#skip-server-cert-verify}

```yaml
skip-server-cert-verify: true
```

Логическое значение, допустимы `true/false`, по умолчанию `false`. Когда включено, сертификаты вышестоящих серверов не проверяются.

## <span class="concord-new-field">skip-server-cert-verify-hostname</span> {#skip-server-cert-verify-hostname}

```yaml
skip-server-cert-verify-hostname:
  - "api.example.com"
```

Список, по умолчанию пуст. Когда `skip-server-cert-verify` выключен, здесь отдельно перечисляются хосты, освобождённые от проверки.

## <span class="concord-new-field">client-source-address</span> {#client-source-address}

Список, по умолчанию пуст.

### <span class="concord-new-field">Пустой список</span> {#client-source-address-empty}

```yaml
client-source-address: []
```

Пустой список означает всех клиентов.

### <span class="concord-new-field">Адреса источника и CIDR</span> {#client-source-address-cidr}

```yaml
client-source-address:
  - "192.168.1.0/24"
  - "-192.168.1.10"
```

После заполнения расшифровка выполняется только для клиентов с этих адресов источника или CIDR.

### <span class="concord-new-field">Источник в TUN</span> {#client-source-address-tun}

В TUN источником локальных приложений является адрес TUN. Если перечислены только другие клиенты, локальный трафик не расшифровывается.

## <span class="concord-new-field">auto-quic-block</span> {#auto-quic-block}

```yaml
auto-quic-block: true
```

Логическое значение, по умолчанию `true`.

### <span class="concord-new-field">true</span> {#auto-quic-block-true}

Когда TLS можно расшифровать и источник удовлетворяет `client-source-address`, все новые потоки UDP к хостам и портам, совпавшим с `hostname`, отбрасываются. Независимо от того, является ли полезная нагрузка QUIC, клиенты затем используют расшифровываемый TCP/TLS.

### <span class="concord-new-field">Записи hostname без порта</span> {#auto-quic-block-no-port}

Записи `hostname` без порта покрывают только порты 80 и 443.

## <span class="concord-new-field">h2</span> {#h2}

```yaml
h2: true
```

Логическое значение, допустимы `true/false`, по умолчанию `false`. Когда включено, клиентам предлагается HTTP/2; серверам он предлагается всегда.
