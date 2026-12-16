# <span class="concord-new-title">Наборы правил</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#ruleset-page}

## <span class="concord-new-title">`[Ruleset Mine]`</span> {#ruleset}

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

Каждая строка раздела — правило без политики, типов из `[Rule]`; строка может оканчиваться на `no-resolve`.

### <span class="concord-new-title">Форма ссылки</span>

```text
[Rule]
RULE-SET,Mine,REJECT
```

Политика определяет исходящий при совпадении правила из набора.

`no-resolve` у строк набора продолжает действовать.

### <span class="concord-new-title">Разделы с одним именем</span>

Когда разделы с одним именем есть в нескольких модулях, итоговый набор один и содержит строки всех модулей.

### <span class="concord-new-title">Пропуск</span>

Пропуск раздела означает отсутствие встроенного набора.
