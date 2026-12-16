# <span class="concord-new-title">url-rewrite</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http-url-rewrite}

Псевдоним `rewrite` — то же, что `url-rewrite`; записи под
двумя ключами имеют одну семантику списка:

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

Тип: список, каждая запись — одна строка. Опущен: записей перезаписи URL нет.

## <span class="concord-new-title">`<регулярное выражение URL> [<замена>] <тип>`</span> {#url-rewrite-form}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 302
```

Части разделены пробелами и пробелов не содержат.

## <span class="concord-new-title">Сопоставление регулярного выражения</span> {#url-rewrite-matching}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
```

Регулярное выражение ищет совпадение во всём URL. Выполняется только первая совпадающая запись.

## <span class="concord-new-title">Замена и группы захвата</span> {#url-rewrite-replacement}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

Замена заменяет только совпавшую часть, остальное сохраняется. Можно ссылаться на группы захвата, как `$1` выше.

## <span class="concord-new-title">Отказы и перенаправления</span> {#url-rewrite-direct-answer}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
```

Отказы и перенаправления отвечают напрямую. Поздние этапы не выполняются.

## <span class="concord-new-title">После `transparent` / `header`</span> {#url-rewrite-after}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 transparent
```

После перезаписи `transparent` / `header` `mock` сопоставляется с новым URL.

## <span class="concord-new-title">reject</span> {#reject}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject
    - ^https://ads\.example\.com/ - reject
```

Замену можно опустить или записать `-`. Ответ — пустой ответ 404, вверх не отправляется.

## <span class="concord-new-title">reject-200</span> {#reject-200}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-200
    - ^https://ads\.example\.com/ - reject-200
```

Замену можно опустить или записать `-`. Ответ — пустой ответ 200.

## <span class="concord-new-title">reject-img</span> {#reject-img}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-img
    - ^https://ads\.example\.com/ - reject-img
```

Замену можно опустить или записать `-`. Ответ — GIF 1×1 со статусом 200.

## <span class="concord-new-title">reject-dict</span> {#reject-dict}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-dict
    - ^https://ads\.example\.com/ - reject-dict
```

Замену можно опустить или записать `-`. Ответ — `{}` со статусом 200.

## <span class="concord-new-title">reject-array</span> {#reject-array}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-array
    - ^https://ads\.example\.com/ - reject-array
```

Замену можно опустить или записать `-`. Ответ — `[]` со статусом 200.

## <span class="concord-new-title">302</span> {#302}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 302
```

Замена обязательна. Перенаправление со статусом 302; `Location` — цель из замены, тело пустое.

## <span class="concord-new-title">307</span> {#307}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 307
```

Замена обязательна. Перенаправление со статусом 307; `Location` — цель из замены, тело пустое.

## <span class="concord-new-title">transparent</span> {#transparent}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 transparent
```

Замена обязательна. URL переписывается заменой и пересылается, без уведомления клиента.

## <span class="concord-new-title">header</span> {#header}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

Замена обязательна. URL переписывается заменой и пересылается, без уведомления клиента.
