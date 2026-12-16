# <span class="concord-new-title">`[URL Rewrite]`</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#url-rewrite}

Синтаксис как у `url-rewrite` в разделе
[Строки перезаписи](../../rewrite.md#url-rewrite).

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
```

## `[Header Rewrite]` {#header-rewrite}

Синтаксис как у `header-rewrite` в разделе
[Строки перезаписи](../../rewrite.md#header-rewrite).

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
```

## `[Body Rewrite]` {#body-rewrite}

Синтаксис как у `body-rewrite` в разделе
[Строки перезаписи](../../rewrite.md#body-rewrite).

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
```

## `[Map Local]` {#map-local}

Синтаксис как у `map-local` в разделе
[Строки перезаписи](../../rewrite.md#map-local).

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
```

Когда данные — файл, его содержимое берётся по URL (загрузка в фоне)
или из файла, которому относительный путь соответствует в
`attachments`.
