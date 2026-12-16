---
description: "MITM в Concord: limits."
---

# <span class="concord-new-field">limits</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#limits}

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

Сопоставление, по умолчанию пусто; его поля — пределы ресурсов MITM. Значения по умолчанию одинаковы на всех платформах.

### <span class="concord-new-field">Положительные значения</span> {#limits-positive}

Положительные поля перекрывают значения по умолчанию.

### <span class="concord-new-field">Ноль или отрицательные значения</span> {#limits-non-positive}

Ноль или отрицательные значения сохраняют значения по умолчанию.

### <span class="concord-new-field">Фиксированные пределы скриптов</span> {#limits-script-fixed}

#### <span class="concord-new-field">$persistentStore</span> {#limits-persistent-store}

```javascript
$persistentStore.write(value, key)
```

Общий предел 8 MiB. Предел одного значения 4 MiB.

#### <span class="concord-new-field">console.log</span> {#limits-console-log}

```javascript
console.log(message)
```

Для ручных запусков сохраняется не более 200 строк.

#### <span class="concord-new-field">$httpClient</span> {#limits-http-client}

```javascript
$httpClient.get(url, callback)
```

Следует не более чем за 20 перенаправлениями. `timeout` по умолчанию 5 секунд; ниже 300 — в секундах, при 300 и выше — в миллисекундах.

### <span class="concord-new-field">script-concurrency</span> {#script-concurrency}

```yaml
script-concurrency: 4
```

Верхний предел одновременно выполняющихся скриптов, суммарно для HTTP-скриптов, скриптов задач и хуков. По умолчанию `4`.

### <span class="concord-new-field">max-body-size</span> {#max-body-size}

```yaml
max-body-size: 10485760
```

Предел обработки тела (байты). По умолчанию `10 MiB`.

### <span class="concord-new-field">body-buffer</span> {#body-buffer}

```yaml
body-buffer: 83886080
```

Суммарный предел буферизации тел запроса и ответа. По умолчанию `80 MiB`.

#### <span class="concord-new-field">body-buffer не задан</span> {#body-buffer-unset}

Предел равен `2 × script-concurrency × max-body-size`. Он также не меньше `max-body-size`.

### <span class="concord-new-field">script-memory</span> {#script-memory}

```yaml
script-memory: 503316480
```

Общий предел памяти скриптов. По умолчанию `480 MiB`.

#### <span class="concord-new-field">На один параллельный скрипт</span> {#script-memory-per-script}

Предел каждого параллельного скрипта равен общему, делённому на `script-concurrency`.

#### <span class="concord-new-field">script-memory не задан</span> {#script-memory-unset}

Предел равен `12 × script-concurrency × max-body-size`.

### <span class="concord-new-field">capture-entries</span> {#capture-entries}

```yaml
capture-entries: 2000
```

Верхний предел сохраняемых записей захвата HTTP. По умолчанию `2000`.

### <span class="concord-new-field">capture-bytes</span> {#capture-bytes}

```yaml
capture-bytes: 67108864
```

Верхний предел байтов захваченных тел. По умолчанию `64 MiB`.

### <span class="concord-new-field">certificate-cache</span> {#certificate-cache}

```yaml
certificate-cache: 1024
```

Верхний предел количества кэшированных листовых сертификатов. По умолчанию `1024`.

### <span class="concord-new-field">max-sessions</span> {#max-sessions}

```yaml
max-sessions: 0
```

Верхний предел параллельных расшифрованных сессий TLS. По умолчанию `0` (без ограничений).
