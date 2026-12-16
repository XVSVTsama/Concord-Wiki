# <span class="concord-new-title">mock</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http-mock}

Каждый элемент — сопоставление, дающее совпавшим запросам статический ответ без отправки выше по цепочке; выполняется только первый совпавший элемент:

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      status-code: 200
      headers:
        Content-Type: application/json
```

## <span class="concord-new-field">match</span> {#mock-match}

```yaml
    - match: ^https://api\.example\.com/ping
```

Тип: регулярное выражение URL, обязательно. Оно ищет совпадение по полному URL с учётом регистра, определяя, на какие запросы отвечает элемент.

## <span class="concord-new-field">text</span> {#mock-text}

```yaml
      text: '{"ok":true}'
```

Тип: строка. Тело ответа в виде текста, `Content-Type` по умолчанию — `text/plain; charset=utf-8`; без него и без `base64` в элементе тело пустое.

## <span class="concord-new-field">base64</span> {#mock-base64}

```yaml
      base64: 'CgVUZXJyeQ=='
```

Тип: строка в кодировке base64. После декодирования — тело ответа, `Content-Type` по умолчанию — `application/octet-stream`; вместе с `text` побеждает `base64`.

## <span class="concord-new-field">status-code</span> {#mock-status-code}

```yaml
      status-code: 201
```

Тип: целое число. Без него: `200`.

## <span class="concord-new-field">headers</span> {#mock-headers}

```yaml
      headers:
        X-Tag: [a, b]
```

Тип: сопоставление имён заголовков со значением или списком значений; без него присутствует только `Content-Type` по умолчанию. Список даёт повторяющиеся заголовки, все сохраняются, а `Content-Type` здесь заменяет значение по умолчанию от `text` / `base64`.
