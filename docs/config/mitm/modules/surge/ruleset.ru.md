# <span class="concord-new-title">Наборы правил</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#ruleset-page}

## <span class="concord-new-title">`[Ruleset Mine]`</span> {#ruleset}

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

Каждая строка раздела — одно правило без политики, тех же типов, что в `[Rule]`, с возможным `no-resolve` в конце; политика ссылающейся строки определяет исходящее при совпадении правила набора, `no-resolve` внутри набора продолжает действовать, разделы с одним именем в нескольких модулях становятся одним набором со строками всех модулей, а пропуск раздела означает отсутствие встроенного набора.
