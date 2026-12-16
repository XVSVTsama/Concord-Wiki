# <span class="concord-new-title">url-rewrite</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http-url-rewrite}

Алиас `rewrite` — то же, что `url-rewrite`, записи обоих ключей имеют общую семантику списка; тип — список по одной строке на элемент, без него записей перезаписи URL нет:

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

## <span class="concord-new-title">`^http://example\.com/ https://example.com/ 302`</span> {#url-rewrite-form}

Три части разделяются пробелами и сами пробелов не содержат; регулярное выражение ищет совпадение по полному URL, выполняется только первый совпавший элемент, а замена заменяет только совпавший участок (несовпавшие начало и конец сохраняются) и может ссылаться на группы захвата.

Отказы и перенаправления отвечают сразу, последующие этапы не выполняются; после перезаписи `transparent` / `header` `mock` сопоставляется с новым URL.

## <span class="concord-new-title">reject</span> {#reject}

Замену можно опустить или записать `-`; ответ — пустой 404, выше по цепочке не отправляется.

## <span class="concord-new-title">reject-200</span> {#reject-200}

Замену можно опустить или записать `-`; ответ — пустой 200.

## <span class="concord-new-title">reject-img</span> {#reject-img}

Замену можно опустить или записать `-`; ответ — GIF 1×1 со статусом 200.

## <span class="concord-new-title">reject-dict</span> {#reject-dict}

Замену можно опустить или записать `-`; ответ — `{}` со статусом 200.

## <span class="concord-new-title">reject-array</span> {#reject-array}

Замену можно опустить или записать `-`; ответ — `[]` со статусом 200.

## <span class="concord-new-title">302</span> {#302}

Замена обязательна; перенаправление 302 с `Location`, равным цели замены, и пустым телом.

## <span class="concord-new-title">307</span> {#307}

Замена обязательна; перенаправление 307 с `Location`, равным цели замены, и пустым телом.

## <span class="concord-new-title">transparent</span> {#transparent}

Замена обязательна; URL перезаписывается заменой и пересылается без уведомления клиента.

## <span class="concord-new-title">header</span> {#header}

Замена обязательна; URL перезаписывается заменой и пересылается без уведомления клиента.
