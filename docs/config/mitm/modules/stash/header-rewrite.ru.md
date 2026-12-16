# <span class="concord-new-title">header-rewrite</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http-header-rewrite}

Тип: список, каждая запись — одна строка. Опущен: записей перезаписи заголовков нет.

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

## <span class="concord-new-title">`<регулярное выражение URL> <фаза>-<действие> <имя заголовка> [значение]`</span> {#header-rewrite-form}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
```

Фаза — `request` или `response`, определяющая, заголовки запроса или ответа редактируются.

## <span class="concord-new-title">Порядок выполнения</span> {#header-rewrite-order}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
```

Все совпадающие записи выполняются по порядку списка. Поздние видят заголовки, изменённые ранними.

## <span class="concord-new-title">Сопоставление имён заголовков</span> {#header-rewrite-name-matching}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-del X-Ad
```

Имена заголовков сопоставляются без учёта регистра.

## <span class="concord-new-title">add</span> {#header-rewrite-add}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
```

Значение — остаток строки, может содержать пробелы. Добавляет один заголовок; существующий заголовок с тем же именем сосуществует с ним.

## <span class="concord-new-title">del</span> {#header-rewrite-del}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-del X-Ad
```

Значение не пишется. Удаляет все значения этого заголовка.

## <span class="concord-new-title">replace</span> {#header-rewrite-replace}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-replace Server concord
```

Значение — остаток строки, может содержать пробелы. Заменяет все значения этого заголовка этим одним.

## <span class="concord-new-title">replace-regex</span> {#header-rewrite-replace-regex}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

Значение — `<regex> <замена>`. Заменяет по регулярному выражению каждое значение этого заголовка, все совпадения; замена может содержать пробелы и ссылаться на группы захвата.
