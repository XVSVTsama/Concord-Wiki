---
description: "MITM в Concord: modules, module-policy, decrypt-tls, ca-fingerprint и module-language."
---

# <span class="concord-new-title">modules / module-policy / decrypt-tls / ca-fingerprint / module-language</span> <span class="concord-new-badge">✦ Новое в Concord</span>

## <span class="concord-new-field">modules</span> {#modules}

```yaml
modules:
  - name: example
    path: example.sgmodule
```

Список, по умолчанию пуст. Объявление модулей, параметры и сопоставление политик см. в [обзоре модулей](modules/index.md). Surge, Loon, Quantumult X, Stash

## <span class="concord-new-field">module-policy</span> {#module-policy}

```yaml
module-policy:
  Proxy: ИмяГруппыУзлов
```

Словарь, по умолчанию пуст. Сопоставляет имена политик, записанные в модулях, именам исходящих подключений в конфигурации.

## <span class="concord-new-field">decrypt-tls</span> {#decrypt-tls}

```yaml
decrypt-tls: true
```

Логическое значение, по умолчанию не задано. Когда выключено, HTTPS перенаправляется как есть, а обрабатывается только открытый HTTP. Хост-приложение записывает это поле по состоянию доверия к CA.

## <span class="concord-new-field">ca-fingerprint</span> {#ca-fingerprint}

```yaml
ca-fingerprint: "<fingerprint>"
```

Строка, по умолчанию пуста. Записывает отпечаток CA, проверенного хостом; TLS расшифровывается только этим CA. Это поле записывает хост-приложение.

## <span class="concord-new-field">module-language</span> {#module-language}

```yaml
module-language: zh-Hans
```

Строка, по умолчанию пуста. Требования модулей оцениваются на этом языке, например `zh-Hans`.
