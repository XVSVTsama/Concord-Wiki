---
description: "Строка перезаписи header-rewrite MITM в Concord: добавление, удаление и замена заголовков запроса и ответа."
---

# header-rewrite {#header-rewrite}

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

## Префикс направления {#header-rewrite-direction}

Если префикс направления не указан, правило по умолчанию действует на стороне запроса, то есть `http-request`; для стороны ответа нужно явно указать `http-response`. Префиксы направления и имена действий нечувствительны к регистру.

## Порядок выполнения {#header-rewrite-order}

Все совпавшие строки применяются по порядку списка, а последующие строки работают с заголовками, изменёнными предыдущими строками.

## Значение берёт остаток строки {#header-rewrite-value-to-end}

`header-add` и `header-replace` используют в качестве значения весь остаток строки после имени действия и имени заголовка, поэтому значение может содержать пробелы.

## Замена по регулярному выражению {#header-rewrite-regex}

Текст замены при замене по регулярному выражению может ссылаться на группы захвата. Если заголовок, указанный в `header-replace-regex`, отсутствует или не совпадает с регулярным выражением, содержимое заголовков не меняется.

## Регистр имён заголовков {#header-rewrite-name-case}

Поиск и сопоставление имён заголовков выполняется без учёта регистра.

## Замена всего блока заголовков {#header-rewrite-whole-head}

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

Замена всего блока заголовков может изменять метод, путь и заголовки запроса, а также строку состояния и заголовки ответа, но путь запроса должен начинаться с `/`. Целевой хост, на который отправляется запрос, остаётся прежним; если `Host` изменён на другой хост, он восстанавливается на исходный, а `Content-Length` или `Transfer-Encoding` нельзя переписать с помощью замены всего блока заголовков.

## header-add {#header-add}

```text
http-request ^https://api\.example\.com/ header-add X-Client concord
```

Добавляет ещё одно значение заголовка с тем же именем. Если заголовок с таким именем уже есть, оба значения сосуществуют, а старое значение не перезаписывается.

## header-replace {#header-replace}

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
```

Заменяет все существующие значения этого заголовка единственным указанным значением; если в запросе или ответе такого заголовка изначально не было, он не добавляется и заголовки остаются как были.

## header-del {#header-del}

```text
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

Удаляет все значения заголовка с таким именем; если заголовка не было, ничего не меняется.

## header-replace-regex {#header-replace-regex}

```text
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
```

Выполняет замену по регулярному выражению по очереди для каждого значения одноимённого заголовка; все совпадения внутри каждого значения заменяются.

## header-text-replace {#header-text-replace}

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
```

Рассматривает весь текст заголовков (включая начальную строку и все строки заголовков) как строку и выполняет замену по регулярному выражению для всех совпадений; поэтому метод, путь запроса, а также код состояния и заголовки ответа могут быть переписаны вместе.
