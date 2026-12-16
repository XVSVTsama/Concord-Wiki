# <span class="concord-new-title">Hosts</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#hosts-page}

## <span class="concord-new-title">`hosts`</span> {#hosts-key}

```yaml
hosts:
  api.example.com: 203.0.113.10
```

`hosts` — ключ верхнего уровня рядом с `dns`, см. [`hosts`](#hosts).

## <span class="concord-new-field">hosts</span> {#hosts}

`hosts` — сопоставление доменов с целями разрешения, значение —
одна цель или список целей:

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

Тип: сопоставление, домены (допустимы подстановочные знаки, такие как `*`) к цели или списку целей. Опущен: `hosts` профиля не меняется.

### <span class="concord-new-title">`api.example.com: 203.0.113.10`</span> {#hosts-ip}

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

Домен разрешается в эти цели, в `hosts` профиля.

#### <span class="concord-new-title">IP, домен-псевдоним и список</span> {#hosts-target-forms}

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

Значение — IP, домен-псевдоним или их список. Порядок списка — порядок целей.

### <span class="concord-new-title">`internal.example.com: server:1.1.1.1`</span> {#hosts-server}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

`nameserver-policy` этого домена; формы серверов как в `dns`.

### <span class="concord-new-title">`internal.example.com: script:clean`</span> {#hosts-script}

```yaml
hosts:
  internal.example.com: script:clean
```

Разрешается этим скриптом `dns`; имя скрипта — после `script:`.

### <span class="concord-new-title">Порядок списка</span> {#hosts-list-order}

```yaml
hosts:
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

При значении-списке порядок списка — порядок целей.

### <span class="concord-new-title">Префиксы `server:` / `script:`</span> {#hosts-prefix-forms}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

`server:` и `script:` — префиксы одного значения, не смешиваются со списком целей.
