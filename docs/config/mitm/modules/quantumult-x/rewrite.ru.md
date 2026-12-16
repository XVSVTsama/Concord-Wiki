# <span class="concord-new-title">Перезаписи</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rewrite}

Перезапись меняет запрос или ответ, чей URL совпал.
Две формы строк:

```text
<регулярное выражение URL> url <тип> …
<регулярное выражение URL> <регулярное выражение заголовков запроса> url-and-header <тип> …
```

`url-and-header` дополнительно требует совпадения заголовков
запроса со вторым выражением; выражение заголовков может содержать
пробелы, выражение URL — нет. Типы не зависят от регистра.

Строки ниже по порядку отклоняют, перенаправляют, меняют тело
ответа, меняют тело ответа через jq и отвечают напрямую локальным
файлом:

```text
^https://ads\.example\.com/ url reject-dict
^http://example\.com/ url 302 https://example.com/
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
^https://api\.example\.com/ping url text/plain\r\nX-From: snippet echo-response ping.txt
```

| Тип | Параметры |
|---|---|
| `reject`, `reject-200`, `reject-img`, `reject-dict`, `reject-array` | Нет |
| `302`, `307` | Одна цель |
| `request-header`, `response-header` | `<регулярное выражение> <тип> <замена>` |
| `request-body`, `response-body` | `<регулярное выражение> <тип> <замена>` |
| `jsonjq-request-body`, `jsonjq-response-body` | Выражение jq |
| `echo-response` | `<Content-Type>[\r\n<имя>: <значение>…] echo-response <файл>` |

- Пять видов `reject` отвечают отказом, в пяти формах.
- `302` и `307` перенаправляют на цель без пробелов.
- `request-header` и `response-header` делают замену по
  регулярному выражению в тексте заголовков запроса / ответа;
  `request-body` и `response-body` — в теле запроса / ответа.
- `jsonjq-request-body` и `jsonjq-response-body` выполняют jq
  над телом запроса / ответа; выражение обязательно, может быть
  в кавычках.
- `echo-response` отвечает напрямую этим файлом как телом,
  статус 200.

В форме строки четырёх типов вида `request-header` тип повторяется
между регулярным выражением и заменой; и выражение, и замена могут
содержать пробелы. В форме строки `echo-response` тип повторяется
между заголовками ответа и файлом; первый сегмент заголовков —
Content-Type, а каждый следующий, отделённый буквальным `\r\n`, —
`<имя>: <значение>`.

## Скриптовые перезаписи {#rewrite-script}

Первое поле параметра — путь скрипта; имя скрипта — часть пути с
именем файла.

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

| Тип | Фаза | Ждёт полное тело |
|---|---|---|
| `script-request-header` | Запрос | Нет |
| `script-request-body` | Запрос | Да |
| `script-response-header` | Ответ | Нет |
| `script-response-body` | Ответ | Да |
| `script-echo-response` | Запрос | Нет |
| `script-analyze-echo-response` | Запрос | Да |

Два вида `echo` выполняются на фазе запроса, и скрипт порождает
ответ.
