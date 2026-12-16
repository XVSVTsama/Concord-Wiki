# <span class="concord-new-title">mock</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http-mock}

Каждая запись — сопоставление, дающее совпадающим запросам
статичный ответ; запрос не идёт вверх по потоку, и выполняется
только первая совпадающая запись:

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      headers:
        Content-Type: application/json
```

## <span class="concord-new-field">match</span> {#mock-match}

Тип: регулярное выражение URL, обязательно.

```yaml
    - match: ^https://api\.example\.com/ping
```

`match` определяет, на какие запросы отвечает запись: регулярное выражение ищет совпадение во всём URL, с учётом регистра.

### <span class="concord-new-title">Части статичного ответа</span> {#mock-match-composition}

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      status-code: 200
      headers:
        Content-Type: application/json
```

## <span class="concord-new-field">text</span> {#mock-text}

Тип: строка. Опущен: тело пустое (при `base64` в той же записи побеждает `base64`).

```yaml
      text: '{"ok":true}'
```

`text` — тело ответа как текст, с `Content-Type` по умолчанию `text/plain; charset=utf-8`.

### <span class="concord-new-title">`Content-Type` в `headers`</span> {#mock-text-content-type}

```yaml
      headers:
        Content-Type: application/json
```

`Content-Type` в `headers` занимает его место.

## <span class="concord-new-field">base64</span> {#mock-base64}

Тип: строка, в кодировке base64. Опущен: тело — `text` той же записи.

```yaml
      base64: 'CgVUZXJyeQ=='
```

`base64` — тело ответа в base64, декодируется для ответа, с `Content-Type` по умолчанию `application/octet-stream`.

### <span class="concord-new-title">Даны и `text`, и `base64`</span> {#mock-base64-both}

```yaml
      text: '{"ok":true}'
      base64: 'CgVUZXJyeQ=='
```

Если даны и `text`, и `base64`, тело — содержимое `base64`. Без обоих тело пустое.

## <span class="concord-new-field">status-code</span> {#mock-status-code}

Тип: целое число. Опущен: `200`.

```yaml
      status-code: 201
```

## <span class="concord-new-field">headers</span> {#mock-headers}

Тип: сопоставление, имена заголовков к значениям или спискам значений. Опущен: только `Content-Type` по умолчанию.

```yaml
      headers:
        Content-Type: application/json
        X-Tag:
          - a
          - b
```

### <span class="concord-new-title">Значение-список</span> {#mock-headers-list}

```yaml
      headers:
        X-Tag:
          - a
          - b
```

Значение-список заставляет одноимённый заголовок появляться несколько раз, все сохраняются.

### <span class="concord-new-title">`Content-Type`</span> {#mock-headers-content-type}

```yaml
      headers:
        Content-Type: application/json
```

При записи `Content-Type` итоговый `Content-Type` — её значение, заменяющее значение по умолчанию для `text` / `base64`.
