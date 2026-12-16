# <span class="concord-new-title">body-rewrite</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http-body-rewrite}

Тип: список, одна строка на элемент. Без него: записей перезаписи тела нет.

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

## <span class="concord-new-title">`^https://api\.example\.com/ response-jq del(.ads)`</span> {#body-rewrite-form}

Этап — `request` или `response`; все совпавшие элементы выполняются по порядку списка, последующие видят изменения тела от предыдущих.

## <span class="concord-new-title">Пути ключей</span> {#body-rewrite-key-path}

Пути ключей — как в Loon, например `data.ads[0].id`, с необязательным префиксом `$` или `$.`; значение, записываемое `json-add` или `json-replace`, — это значение JSON, если записано как JSON, иначе эта строка.

## <span class="concord-new-title">replace-regex</span> {#body-rewrite-replace-regex}

Аргументы — пары «регулярное выражение и замена», возможно несколько, каждая пара без пробелов, замена может ссылаться на группы захвата; пары выполняются по очереди, каждая видит результат предыдущей.

## <span class="concord-new-title">jq</span> {#body-rewrite-jq}

Аргумент — выражение jq, берётся как остаток строки и может содержать пробелы; jq выполняется на теле.

## <span class="concord-new-title">json-add</span> {#body-rewrite-json-add}

Аргументы — пары «путь ключа и значение»; записываются только отсутствующие или `null` пути.

## <span class="concord-new-title">json-replace</span> {#body-rewrite-json-replace}

Аргументы — пары «путь ключа и значение»; затрагиваются только пути, не являющиеся ни `null`, ни `false`.

## <span class="concord-new-title">json-del</span> {#body-rewrite-json-del}

Аргумент — путь ключа; удаляются только пути, не являющиеся ни `null`, ни `false`.
