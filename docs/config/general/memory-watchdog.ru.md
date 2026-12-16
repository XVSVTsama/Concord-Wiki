# Сторожевой таймер памяти

## <span class="concord-new-field">memory-watchdog</span> <span class="concord-new-badge">✦ Concord 新增</span> {#_10}

Сторожевой таймер памяти на уровне процесса. По умолчанию отключён.

Он включается, когда выполнено любое из условий: `memory-watchdog: true`, `memory-report-only: true`, `memory-limit > 0` или `memory-safety-margin > 0`.

```{.yaml linenums="1"}
memory-watchdog: false
# Включён ли сторожевой таймер, по умолчанию false
memory-limit: 0
# Фиксированный лимит памяти в байтах, по умолчанию 0 (без фиксированного лимита)
memory-safety-margin: 0
# Запас безопасности в байтах, по умолчанию 0
memory-report-only: false
# Режим только отчётности, по умолчанию false
```


### memory-limit

Когда `memory-limit` положителен, таймер работает в режиме фиксированного лимита. Иначе — в режиме доступной памяти системы, например cgroup или `/proc/meminfo` в Linux/Android либо `GlobalMemoryStatusEx` в Windows.

Если значение доступной памяти прочитать не удаётся, сторожевой таймер остаётся отключённым. Например, на настольных macOS без заданного лимита.

### memory-report-only

При `memory-report-only: true` давление памяти по-прежнему публикуется, а безпотерьное освобождение пулов/аллокатора по-прежнему выполняется. Пропускаются только закрытие подключений и сброс сессий/DNS.

### Приоритет

Приоритет: значения, явно заданные хостом через `options` RPC `config.apply`/`config.patch` > аргументы командной строки `concord run` > файл конфигурации.

Аргументы командной строки: `--memory-watchdog`, `--memory-limit`, `--memory-safety-margin` и `--memory-report-only`. При перезагрузке файла конфигурации через SIGHUP или `PUT /configs` управляющего API переопределения хоста и командной строки сохраняются.
