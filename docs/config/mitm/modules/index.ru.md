---
description: "Модули MITM в Concord: распознавание четырёх форматов Surge, Loon, Quantumult X и Stash, порядок слияния и module-policy."
---

# <span class="concord-new-title">Модули</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#index}

```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: example
      path: example.sgmodule
```

```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: inline-example
      text: |
        [MITM]
        hostname = %APPEND% *.example.com
```

`mitm.modules` перечисляет модули. Concord читает модули форматов Surge, Loon, Quantumult X и Stash. Даётся одно из `path` и `text`.

## <span class="concord-new-field">Surge</span> {#format-surge}

```text
#!name=example
[MITM]
hostname = %APPEND% *.example.com
```

`.sgmodule`, текст с разделами, `#!arguments` объявляет аргументы. [Модули Surge](surge/index.md)

## <span class="concord-new-field">Loon</span> {#format-loon}

```text
[Rewrite]
```

Плагин: разделы Surge плюс `[Rewrite]`, `[Argument]` и строки нового стиля. [Плагины Loon](loon/index.md)

## <span class="concord-new-field">Quantumult X</span> {#format-quantumult-x}

```text
[rewrite_local]
```

Фрагмент: голые строки и разделы вида `[rewrite_local]`. [Фрагменты Quantumult X](quantumult-x/index.md)

## <span class="concord-new-field">Stash</span> {#format-stash}

```text
http:
```

`.stoverride`, YAML-переопределение. [Переопределения Stash](stash/index.md). Формат распознаётся по содержимому, см. [Распознавание формата](recognition.md#recognition).

## <span class="concord-new-field">name</span> {#name}

```yaml
modules:
  - name: example
    path: example.sgmodule
```

Имя модуля, строка, по умолчанию пусто, уникально среди модулей.

## <span class="concord-new-field">path</span> {#path}

Путь файла модуля, строка без значения по умолчанию, относительно каталога `mitm/` в домашнем каталоге.

## <span class="concord-new-field">text</span> {#text}

```yaml
modules:
  - name: inline-example
    text: |
      [MITM]
      hostname = %APPEND% *.example.com
```

Полный текст модуля, строка без значения по умолчанию, записанный прямо в конфигурации. Альтернатива `path`; если даны оба, `text` имеет приоритет.

## <span class="concord-new-field">enabled</span> {#enabled}

```yaml
modules:
  - name: example
    path: example.sgmodule
    enabled: false
```

Включён ли модуль, логическое значение, по умолчанию включён (`true`). Когда выключен (`false`), содержимое модуля не сливается, а удалённые файлы, на которые он ссылается, не загружаются.

## <span class="concord-new-field">arguments</span> {#arguments}

```{.yaml linenums="1"}
mitm:
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        host: api.example.com
        on: true
```

Значения параметров, передаваемые модулю, сопоставление, по умолчанию пусто. Ключи — имена параметров, значения — значения, заданные этим параметрам.

### <span class="concord-new-field">Скалярные значения</span> {#arguments-scalars}

Значения служат значениями параметров в текстовой форме. Скаляры YAML, такие как логические значения и числа, считаются в их текстовой форме.

### <span class="concord-new-field">null</span> {#arguments-null}

Значение параметра `null` пусто.

### <span class="concord-new-field">Тип параметра</span> {#arguments-type}

Тип параметра определяется собственным объявлением модуля; см. страницы форматов.

### <span class="concord-new-field">Объявленные параметры, которые не заданы</span> {#arguments-default}

Объявленные параметры, не заданные здесь, берут значение по умолчанию из объявления.

## <span class="concord-new-field">attachments</span> {#attachments}

```yaml
modules:
  - name: example
    path: example.sgmodule
    attachments:
      clean.js: clean.js
```

Сопоставление относительных путей, на которые ссылается модуль, с файлами в каталоге ресурсов, по умолчанию пусто. Ключи — относительные пути, записанные в модуле, значения — имена файлов в `mitm/resources/` под домашним каталогом.

### <span class="concord-new-field">Ссылки по относительному пути</span> {#attachments-references}

скрипты, файлы Map Local, файлы jq, наборы правил Ссылки по относительному пути, такие как выше, через это сопоставление соответствуют действительным файлам.

### <span class="concord-new-field">Ссылки URL</span> {#attachments-url-references}

Ссылки URL `http://`/`https://` см. в [Удалённые файлы](merge-order.md#remote-files-ready).

## <span class="concord-new-field">module-policy</span> {#module-policy}

```{.yaml linenums="1"}
mitm:
  module-policy:
    Proxy: имя-группы-прокси
```

`module-policy` пишется под `mitm` и действует на все модули. Сопоставление имён политик модулей с именами исходящих конфигурации, по умолчанию пусто.

### <span class="concord-new-field">Сопоставленные имена</span> {#module-policy-mapped}

Имена политик в правилах модулей через это сопоставление соответствуют именам исходящих в конфигурации.

### <span class="concord-new-field">Несопоставленные имена</span> {#module-policy-unmapped}

Несопоставленные имена соответствуют исходящим с тем же именем.

### <span class="concord-new-field">Встроенные политики</span> {#module-policy-builtins}

`DIRECT`, `REJECT`. Встроенные политики, такие как выше, не сопоставляются.

## <span class="concord-new-field">module-language</span> {#module-language}

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

`module-language` пишется под `mitm` и действует на все модули. Строка, по умолчанию пусто. Переменная `LANGUAGE` выражений требования принимает это значение; см. [Выражения требования](requirement.md#requirement).

- [`.sgmodule` / `[Rewrite]` / `[rewrite_local]` / `.stoverride`](recognition.md)
- [`#!name` / `#!desc` / `#!author` / `#!icon` / `#!homepage` / `#!category` / `#!arguments-desc` / `#!system` / `#!tag`](meta.md)
- [`#!requirement`](requirement.md)
- [`modules`](merge-order.md)
