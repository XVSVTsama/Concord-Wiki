# <span class="concord-new-title">[Rule]</span> и <span class="concord-new-title">[Remote Rule]</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rule-remote-rule}

Базовая форма `[Rule]` — как в Surge. Две дополнительные формы Loon таковы:

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt,Proxy
```

- В строке, где третий сегмент — параметр или пуст, политика — `DIRECT`.
- Вся строка в виде `<URL набора правил>,<политика>[,параметры…]` ссылается
  на удалённый набор правил.

В `[Remote Rule]` один удалённый набор правил на строку:

```text
https://cdn.test/rules.txt,Proxy,tag=Пример
```

| Часть | Значения | По умолчанию |
|---|---|---|
| URL | Адрес набора правил, обязателен, в начале строки | — |
| Политика | Имя политики, позиционно или `policy=<политика>` | `DIRECT` |
| `tag` | Текст, имя | Нет |
| `enabled` | `false` | Включено |

Строка с `enabled=false` не включается.
