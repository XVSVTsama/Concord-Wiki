# <span class="concord-new-title">body-rewrite</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http-body-rewrite}

Тип: список, каждая запись — одна строка. Опущен: записей перезаписи тела нет.

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

## <span class="concord-new-title">`<регулярное выражение URL> <фаза>-<действие> …`</span> {#body-rewrite-form}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
```

Фаза — `request` или `response`.

## <span class="concord-new-title">Порядок выполнения</span> {#body-rewrite-order}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
```

Все совпадающие записи выполняются по порядку списка. Поздние видят тело, изменённое ранними.

## <span class="concord-new-title">Пути ключей</span> {#body-rewrite-key-path}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-del data.ads[0].id
```

Пути ключей — как в Loon: `data.ads[0].id`, с необязательным префиксом `$` или `$.`.

## <span class="concord-new-title">Значение, записываемое `json-add`, `json-replace`</span> {#body-rewrite-json-value}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-add data.new true
```

Записываемое значение — значение JSON, когда оно записано как JSON. В противном случае — эта строка.

## <span class="concord-new-title">replace-regex</span> {#body-rewrite-replace-regex}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

Аргументы — пары «регулярное выражение и замена», возможно несколько. Тело заменяется по парам, каждая пара видит результат предыдущей.

### <span class="concord-new-title">Форма каждой пары</span> {#body-replace-regex-pairs}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

Ни одна часть пары не содержит пробелов. Замена может ссылаться на группы захвата.

## <span class="concord-new-title">jq</span> {#body-rewrite-jq}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
```

Аргумент — выражение jq, остаток строки, может содержать пробелы. Выполняет jq над телом.

## <span class="concord-new-title">json-add</span> {#body-rewrite-json-add}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-add data.new true
```

Аргументы — пары «путь ключа и значение». Пишет только отсутствующие пути или пути со значением `null`.

## <span class="concord-new-title">json-replace</span> {#body-rewrite-json-replace}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-replace data.ad false
```

Аргументы — пары «путь ключа и значение». Трогает только пути, которые не `null` и не `false`.

## <span class="concord-new-title">json-del</span> {#body-rewrite-json-del}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-del data.ads
```

Аргумент — путь ключа. Удаляет только пути, которые не `null` и не `false`.
