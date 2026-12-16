# <span class="concord-new-title">Служба DNS</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#dns}

## <span class="concord-new-title">`dns`</span> {#dns-key}

```yaml
dns:
  nameserver:
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

## <span class="concord-new-title">Формы серверов</span> {#server-forms}

Формы серверов — как в `[General]` Surge.

### <span class="concord-new-title">IP</span> {#server-ip}

```yaml
dns:
  nameserver:
    - 1.1.1.1
```

### <span class="concord-new-title">IP с портом</span> {#server-ip-port}

```yaml
dns:
  nameserver:
    - 1.1.1.1:5353
```

### <span class="concord-new-title">IPv6</span> {#server-ipv6}

```yaml
dns:
  nameserver:
    - "[2606:4700:4700::1111]"
```

### <span class="concord-new-title">`system` / `syslib`</span> {#server-system}

```yaml
dns:
  nameserver:
    - system
    - syslib
```

`system` / `syslib` — как `system://`.

### <span class="concord-new-title">`udp://`</span> {#server-udp}

```yaml
dns:
  nameserver:
    - udp://1.1.1.1
```

### <span class="concord-new-title">`tcp://`</span> {#server-tcp}

```yaml
dns:
  nameserver:
    - tcp://1.1.1.1
```

### <span class="concord-new-title">`tls://`</span> {#server-tls}

```yaml
dns:
  nameserver:
    - tls://dns.example.com
```

### <span class="concord-new-title">`https://`</span> {#server-https}

```yaml
dns:
  nameserver:
    - https://dns.example.com/dns-query
```

### <span class="concord-new-title">`http://`</span> {#server-http}

```yaml
dns:
  nameserver:
    - http://dns.example.com/dns-query
```

### <span class="concord-new-title">`quic://`</span> {#server-quic}

```yaml
dns:
  nameserver:
    - quic://dns.example.com
```

### <span class="concord-new-title">`system://`</span> {#server-system-url}

```yaml
dns:
  nameserver:
    - system://
```

### <span class="concord-new-title">`dhcp://`</span> {#server-dhcp}

```yaml
dns:
  nameserver:
    - dhcp://
```

### <span class="concord-new-title">`rcode://`</span> {#server-rcode}

```yaml
dns:
  nameserver:
    - rcode://
```

### <span class="concord-new-title">`h3://`</span> {#server-h3}

```yaml
dns:
  nameserver:
    - h3://dns.example.com/dns-query
```

Адрес, начинающийся с `h3://`, считается адресом `https` с `#h3=true`.

Каждый ключ по умолчанию пуст.

## <span class="concord-new-title">Порядок списков</span> {#list-order}

```yaml
dns:
  nameserver:
    - 1.1.1.1
  default-nameserver:
    - 223.5.5.5
  fake-ip-filter:
    - "*.example.com"
```

Итоговый порядок трёх ключей-списков определяет метка в комментарии в строке ключа. Формы порядка — в трёх разделах ниже.

### <span class="concord-new-title">`nameserver-policy`</span> {#list-order-policy}

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
```

У `nameserver-policy` такой семантики меток нет. Его записи присоединяются к `nameserver-policy` профиля.

## <span class="concord-new-title">`#!append`</span> {#append}

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
```

### <span class="concord-new-title">Без метки</span> {#order-default}

```yaml
dns:
  nameserver:
    - 1.1.1.1
```

По умолчанию этот список первым, соответствующий список профиля после него.

### <span class="concord-new-title">Порядок при `#!append`</span> {#order-append}

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
```

При `#!append` список профиля первым, этот список после него.

## <span class="concord-new-title">`#!replace`</span> {#replace}

```yaml
dns:
  nameserver: #!replace
    - 1.1.1.1
```

### <span class="concord-new-title">Порядок при `#!replace`</span> {#order-replace}

```yaml
dns:
  nameserver: #!replace
    - 1.1.1.1
```

При `#!replace` остаётся только этот список.

## <span class="concord-new-field">nameserver</span> {#nameserver}

Тип: список серверов или одно значение. Опущен: `dns.nameserver` профиля не меняется.

```yaml
dns:
  nameserver:
    - 1.1.1.1
    - https://dns.example.com/dns-query
```

`nameserver` попадает в `dns.nameserver` профиля; его порядок относительно собственного списка профиля задаёт метка в строке ключа, как выше.

### <span class="concord-new-title">Порядок внутри списка</span> {#nameserver-inner-order}

```yaml
dns:
  nameserver:
    - 1.1.1.1
    - https://dns.example.com/dns-query
```

Порядок внутри списка — как записан.

## <span class="concord-new-field">default-nameserver</span> {#default-nameserver}

Тип: список серверов или одно значение. Опущен: `dns.default-nameserver` профиля не меняется.

```yaml
dns:
  default-nameserver:
    - 223.5.5.5
```

`default-nameserver` попадает в `dns.default-nameserver` профиля — серверы по умолчанию, используемые для разрешения доменных имён других серверов DNS.

### <span class="concord-new-title">Метка и порядок</span> {#default-nameserver-order}

```yaml
dns:
  default-nameserver: #!append
    - 223.5.5.5
```

Семантика меток и порядка — как у `nameserver`.

## <span class="concord-new-field">fake-ip-filter</span> {#fake-ip-filter}

Тип: список или одно значение, каждая запись — шаблон домена. Опущен: `dns.fake-ip-filter` профиля не меняется.

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

`fake-ip-filter` попадает в `dns.fake-ip-filter` профиля: совпадающие домены не идут через fake-ip.

### <span class="concord-new-title">Метка и порядок</span> {#fake-ip-filter-order}

```yaml
dns:
  fake-ip-filter: #!append
    - "*.example.com"
```

Семантика меток и порядка — как у `nameserver`.

### <span class="concord-new-title">Форма каждой записи</span> {#fake-ip-filter-entry}

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

Каждая запись присоединяется к списку как записана, в форме записей `fake-ip-filter` профиля.

## <span class="concord-new-field">nameserver-policy</span> {#nameserver-policy}

Тип: сопоставление, домены к серверу или списку серверов. Опущен: записи серверов по доменам не присоединяются.

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
    internal.example.com:
      - 10.0.0.53
      - 10.0.0.54
```

Каждая запись `nameserver-policy` называет серверы разрешения для этого домена и попадает в `dns.nameserver-policy` профиля.

### <span class="concord-new-title">Одно значение и список из одной записи</span> {#nameserver-policy-single}

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
```

Одно значение и список из одной записи — одно и то же.

### <span class="concord-new-title">`server:` под `hosts`</span> {#nameserver-policy-hosts-server}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

Форма `server:` под [`hosts`](hosts.md#hosts) попадает туда же.
