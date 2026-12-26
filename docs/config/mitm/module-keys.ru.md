---
description: "MITM в Concord: modules, module-policy, decrypt-tls, ca-fingerprint и module-language."
---

# modules

## modules {#modules}

```yaml
modules:
  - name: example
    path: example.sgmodule
```

Список объявлений модулей, по умолчанию пуст. Поля каждого элемента, допустимые параметры и сопоставление политик см. в [обзоре модулей](modules/index.md). Поддерживается чтение модулей во всех четырёх форматах: Surge, Loon, Quantumult X и Stash.

## module-policy {#module-policy}

```yaml
module-policy:
  Proxy: 节点组名
```

Таблица сопоставления политик, по умолчанию пуста. Она переводит имена политик, записанные в модулях, в имена исходящих подключений, уже имеющиеся в файле конфигурации.

## decrypt-tls {#decrypt-tls}

```yaml
decrypt-tls: true
```

Логическое значение, по умолчанию включено, если не указано; при выключенном значении HTTPS перенаправляется как есть, а обрабатывается только открытый HTTP. Это поле хост-приложение записывает по состоянию доверия к CA.

## ca-fingerprint {#ca-fingerprint}

```yaml
ca-fingerprint: "<fingerprint>"
```

Строка, по умолчанию пуста. Записывает отпечаток CA, проверенного хостом; после указания TLS расшифровывается только с CA, чей отпечаток совпадает. Это поле записывает хост-приложение.

## module-language {#module-language}

```yaml
module-language: zh-Hans
```

Строка, по умолчанию пуста. Переменная требования `LANGUAGE` в модулях читает это значение, например `zh-Hans`.
