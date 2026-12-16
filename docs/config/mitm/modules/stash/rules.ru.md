# <span class="concord-new-title">Правила</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rules}

## <span class="concord-new-title">Форма строки правила</span> {#rule-line-form}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

Каждая запись `rules` — одна строка правила, синтаксис как в `[Rule]` Surge.

## <span class="concord-new-title">Позиция и порядок</span> {#rules-position-order}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

Правила ставятся перед собственными правилами профиля и сопоставляются по порядку списка.

## <span class="concord-new-title">`RULE-SET,<имя>,<политика>`</span> {#rule-set-reference}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

Тип: список, каждая запись — одна строка правила. Опущен: правила не присоединяются.

Любое другое имя политики — исходящее направление в профиле.

## <span class="concord-new-title">DIRECT</span> {#direct}

```yaml
rules:
  - DOMAIN-SUFFIX,example.com,DIRECT
```

`DIRECT` — прямое соединение.

## <span class="concord-new-title">REJECT</span> {#reject}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

`REJECT` и родственные имена — отказы.

## <span class="concord-new-title">RULE-SET</span> {#rule-set}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

Нагрузка `RULE-SET` — имя набора правил, объявленного в [`rule-providers`](rule-providers.md#rule-providers).

### <span class="concord-new-title">Политика</span> {#rule-set-policy}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

Его политика определяет исходящее направление для соединений, совпадающих с этим набором.
