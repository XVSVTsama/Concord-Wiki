---
description: "Строка перезаписи header-rewrite MITM в Concord: добавление, удаление и замена заголовков запроса и ответа."
---

# <span class="concord-new-title">header-rewrite</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#header-rewrite}

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

## <span class="concord-new-field">Префикс направления</span> {#header-rewrite-direction}

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

Префикс направления по умолчанию — `http-request`. Префиксы и имена действий нечувствительны к регистру.

## <span class="concord-new-field">Порядок выполнения</span> {#header-rewrite-order}

Все совпавшие строки выполняются в порядке списка. Последующие строки видят заголовки такими, какими их изменили предыдущие.

## <span class="concord-new-field">Значение берёт остаток строки</span> {#header-rewrite-value-to-end}

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
```

Значение в `header-add` и `header-replace` берёт весь оставшийся текст до конца строки и может содержать пробелы.

## <span class="concord-new-field">Замена по регулярному выражению</span> {#header-rewrite-regex}

```text
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
```

Замена по регулярному выражению может ссылаться на группы захвата. Когда целевой заголовок `header-replace-regex` отсутствует или не совпадает, заголовки не меняются.

## <span class="concord-new-field">Регистр имён заголовков</span> {#header-rewrite-name-case}

Действия с заголовками ищут заголовки по имени без учёта регистра.

## <span class="concord-new-field">Замена всех заголовков</span> {#header-rewrite-whole-head}

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

После замены всех заголовков метод и путь запроса и код статуса ответа могут отличаться от исходных, а путь начинается с `/`. Целевой хост остаётся исходным хостом.

## <span class="concord-new-field">header-add</span> {#header-add}

Добавить заголовок. Если заголовок с тем же именем уже есть, они сосуществуют, а не перекрывают друг друга

```text
http-request ^https://api\.example\.com/ header-add X-Client concord
```

## <span class="concord-new-field">header-replace</span> {#header-replace}

Заменить все значения одноимённого заголовка этим одним. Если такого заголовка изначально нет, заголовки остаются без изменений

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
```

## <span class="concord-new-field">header-del</span> {#header-del}

Удалить все значения одноимённого заголовка. Если его изначально нет, заголовки остаются без изменений

```text
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

## <span class="concord-new-field">header-replace-regex</span> {#header-replace-regex}

Выполнить замену по регулярному выражению в каждом значении одноимённого заголовка, заменяются все совпадения в значении

```text
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
```

## <span class="concord-new-field">header-text-replace</span> {#header-text-replace}

Выполнить замену по регулярному выражению во всём тексте заголовков, заменяются все совпадения, могут меняться метод, путь, код статуса и заголовки

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
```
