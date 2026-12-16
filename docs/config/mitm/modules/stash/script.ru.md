# <span class="concord-new-title">script</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http-script}

Каждый элемент — сопоставление, `name` которого соответствует коду одноимённого элемента [`script-providers`](script-providers.md#script-providers):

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

```yaml
      name: clean
```

Тип: строка, обязательно; имя скрипта и ключ `script-providers`, код берётся из `url`, `path` или `payload` одноимённого элемента, одно `name` может встречаться в нескольких элементах с разными `match` и `type`.

## <span class="concord-new-field">type</span> {#script-type}

```yaml
      type: response
```

Значения: `request`, `response`, обязательно; `request` выполняется перед отправкой запроса, `response` — после возврата ответа и перед передачей клиенту, в пределах одного этапа выполняется первое совпадение `match`, остальные — нет.

## <span class="concord-new-field">match</span> {#script-match}

```yaml
      match: ^https://api\.example\.com/
```

Тип: регулярное выражение URL, обязательно; ищет совпадение по полному URL с учётом регистра, при `type: response` сопоставляется по-прежнему с URL исходного запроса.

## <span class="concord-new-field">require-body</span> {#script-require-body}

```yaml
      require-body: true
```

Тип: логическое, без него — `false`; при `true` выполнение ждёт полного тела, тело — в `$request.body` или `$response.body`, при `false` выполнение начинается по прибытии заголовков и `body` отсутствует, `binary-mode` и `max-size` действуют только при чтении тела.

## <span class="concord-new-field">binary-mode</span> {#script-binary-mode}

```yaml
      binary-mode: true
```

Тип: логическое, без него — `false`; задаёт форму `body`: строка при `false`, `ArrayBuffer` при `true`.

## <span class="concord-new-field">max-size</span> {#script-max-size}

```yaml
      max-size: 1048576
```

Тип: целое число (байты); предел тела, читаемого скриптом, действует при `require-body: true`, без него или при `0` предел — `limits.max-body-size` профиля, положительное значение ограничивает им и не выше `limits.body-buffer`, `-1` берёт полный `limits.body-buffer`.

## <span class="concord-new-field">timeout</span> {#script-timeout}

```yaml
      timeout: 10
```

Тип: число (секунды), допустимы десятичные, без него — тайм-аут скрипта по умолчанию `5` секунд; тайм-аут одного запуска, включая ожидание перед запуском, для HTTP-скриптов с пределом `60` секунд, большие значения считаются как `60`, предел скриптов по расписанию — [`timeout` в `cron`](cron.md#cron-timeout).

## <span class="concord-new-field">argument</span> {#script-argument}

```yaml
      argument: "region=${args.region}"
```

Тип: строка, без него пустая; аргумент, передаваемый скрипту и читаемый как `$argument`, `${args.<имя>}` сначала подставляется по [правилам заполнения](arguments.md#args-fill), пример в итоге — `region=` плюс выбранное значение `region`.
