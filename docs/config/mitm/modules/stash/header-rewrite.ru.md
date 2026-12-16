# <span class="concord-new-title">header-rewrite</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http-header-rewrite}

Тип: список, одна строка на элемент. Без него: записей перезаписи заголовков нет.

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

## <span class="concord-new-title">`<регулярное выражение URL> <этап>-<действие> <заголовок> [значение]`</span> {#header-rewrite-form}

Этап — `request` или `response`; все совпавшие элементы выполняются по порядку списка, последующие видят изменения заголовков от предыдущих, имена заголовков сопоставляются без учёта регистра.

## <span class="concord-new-title">add</span> {#header-rewrite-add}

Значение — остаток строки, может содержать пробелы; добавляет один заголовок, сосуществуя с существующим того же имени.

## <span class="concord-new-title">del</span> {#header-rewrite-del}

Значение не пишется; удаляются все значения заголовка.

## <span class="concord-new-title">replace</span> {#header-rewrite-replace}

Значение — остаток строки, может содержать пробелы; заменяет все значения заголовка этим одним.

## <span class="concord-new-title">replace-regex</span> {#header-rewrite-replace-regex}

Значение — `<регулярное выражение> <замена>`; замена по регулярному выражению применяется к каждому значению заголовка, заменяя все совпадения, замена может содержать пробелы и ссылки на группы захвата.
