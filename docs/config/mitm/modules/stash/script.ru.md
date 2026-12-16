# <span class="concord-new-title">script</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http-script}

Каждая запись — сопоставление, а `name` соответствует скрипту
в одноимённой записи [`script-providers`](script-providers.md#script-providers):

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
      timeout: 10
```

## <span class="concord-new-field">name</span> {#script-name}

Тип: строка, обязательно.

```yaml
      name: clean
```

`name` — имя скрипта и одновременно его ключ в `script-providers`: выполняется код одноимённой записи — `url`, `path` или `payload`.

### <span class="concord-new-title">Одно `name`, несколько записей</span> {#script-name-multiple}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: request
    - match: ^https://api\.example\.com/
      name: clean
      type: response
```

Одно `name` может встречаться в нескольких записях `script`, повешенное на разные значения `match` и `type`.

## <span class="concord-new-field">type</span> {#script-type}

Значения: `request`, `response`; обязательно.

```yaml
      type: response
```

Внутри одного этапа выполняется первая запись, чей `match` совпал; остальные не выполняются.

### <span class="concord-new-title">request</span> {#script-type-request}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: request
```

`request` выполняется перед отправкой запроса.

### <span class="concord-new-title">response</span> {#script-type-response}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
```

`response` выполняется после возврата ответа, перед передачей клиенту.

## <span class="concord-new-field">match</span> {#script-match}

Тип: регулярное выражение URL, обязательно.

```yaml
      match: ^https://api\.example\.com/
```

`match` определяет, на какие запросы повешена запись: регулярное выражение ищет совпадение во всём URL, с учётом регистра.

### <span class="concord-new-title">С чем сопоставляется `type: response`</span> {#script-match-response}

```yaml
      match: ^https://api\.example\.com/
      type: response
```

При `type: response` оно по-прежнему сопоставляется с URL исходного запроса.

## <span class="concord-new-field">require-body</span> {#script-require-body}

Тип: логическое. Опущен: `false`.

```yaml
      require-body: true
```

### <span class="concord-new-title">`require-body: true`</span> {#script-require-body-true}

```yaml
      require-body: true
```

При `true` скрипт выполняется, когда полное тело прибыло, тело — в `$request.body` или `$response.body`.

### <span class="concord-new-title">`require-body: false`</span> {#script-require-body-false}

```yaml
      require-body: false
```

При `false` он выполняется, когда прибывают заголовки, и `body` не появляется.

### <span class="concord-new-title">`binary-mode`, `max-size`</span> {#script-body-reading-group}

```yaml
      require-body: true
      binary-mode: true
      max-size: 1048576
```

Те два действуют, только когда тело читается.

## <span class="concord-new-field">binary-mode</span> {#script-binary-mode}

Тип: логическое. Опущен: `false`.

```yaml
      binary-mode: true
```

`binary-mode` определяет форму `body`: строка при `false`, `ArrayBuffer` при `true`.

### <span class="concord-new-title">При совместном использовании с `require-body: true`</span> {#script-binary-mode-with-body}

```yaml
      require-body: true
      binary-mode: true
```

## <span class="concord-new-field">max-size</span> {#script-max-size}

Тип: целое число (байты). Опущен или `0`: предел — `limits.max-body-size` профиля.

```yaml
      max-size: 1048576
```

`max-size` — предел тела, которое может прочитать скрипт, действующий при `require-body: true`.

### <span class="concord-new-title">Положительное значение</span> {#script-max-size-positive}

```yaml
      max-size: 1048576
```

Положительное значение — предел, не выше `limits.body-buffer`.

### <span class="concord-new-title">`max-size: -1`</span> {#script-max-size-minus-one}

```yaml
      max-size: -1
```

`-1` берёт полный `limits.body-buffer`.

## <span class="concord-new-field">timeout</span> {#script-timeout}

Тип: число (секунды), допустимы дроби. Опущен: время ожидания скрипта по умолчанию, `5` секунд.

```yaml
      timeout: 10
```

`timeout` — время ожидания одного запуска в секундах, с пределом `60` секунд для HTTP-скриптов; большее значение считается как `60`.

### <span class="concord-new-title">Ожидание перед запуском</span> {#script-timeout-waiting}

```yaml
      timeout: 10
```

Время ожидания перед запуском входит в него.

### <span class="concord-new-title">Предел для скриптов по расписанию</span> {#script-timeout-cron}

```yaml
cron:
  script:
    - name: daily
      timeout: 10
```

У скриптов по расписанию другой предел, см. [`timeout` в `cron`](cron.md#cron-timeout).

## <span class="concord-new-field">argument</span> {#script-argument}

Тип: строка. Опущен: пусто.

```yaml
      argument: "region=${args.region}"
```

`argument` — аргумент, передаваемый скрипту, читается как `$argument`.

### <span class="concord-new-title">`${args.region}`</span> {#script-argument-fill}

```yaml
      argument: "region=${args.region}"
```

`${args.<имя>}` внутри него подставляется сначала, по [правилам подстановки](arguments.md#args-fill), так что пример в итоге — `region=` плюс выбранное значение `region`.
