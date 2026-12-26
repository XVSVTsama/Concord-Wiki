---
description: "MITM в Concord: распознавание четырёх форматов Surge, Loon, Quantumult X и Stash, порядок слияния и module-policy."
---

# Модули {#index}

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

`mitm.modules` перечисляет модули для загрузки. Concord читает модули четырёх форматов: Surge, Loon, Quantumult X и Stash. Содержимое одного модуля берётся из `path` или `text`, одно из двух.

## Surge {#format-surge}

```text
#!name=example
[MITM]
hostname = %APPEND% *.example.com
```

Модули Surge обычно представляют собой файлы `.sgmodule` в текстовом формате с разделами; параметры можно объявить с помощью `#!arguments`. Подробнее см. [Модули Surge](surge/index.md).

## Loon {#format-loon}

```text
[Rewrite]
```

Помимо разделов в стиле Surge, плагины Loon добавляют `[Rewrite]`, `[Argument]` и строки правил нового стиля. Подробнее см. [Плагины Loon](loon/index.md).

## Quantumult X {#format-quantumult-x}

```text
[rewrite_local]
```

Фрагмент Quantumult X может содержать как голые строки без заголовка раздела, так и разделы вроде `[rewrite_local]`. Подробнее см. [Фрагменты Quantumult X](quantumult-x/index.md).

## Stash {#format-stash}

```text
http:
```

Модули Stash используют формат YAML-переопределения `.stoverride`; см. [Переопределения Stash](stash/index.md). Формат определяется по особенностям содержимого; точные правила см. в разделе [Распознавание формата](recognition.md#recognition).

## name {#name}

```yaml
modules:
  - name: example
    path: example.sgmodule
```

Имя модуля, строка, по умолчанию пустая; должно быть уникальным среди всех модулей. Если более поздний модуль повторяет уже существующее имя, он не вступает в силу.

## path {#path}

Путь к файлу модуля, строка без значения по умолчанию; разрешается относительно каталога `mitm/` в домашнем каталоге.

## text {#text}

```yaml
modules:
  - name: inline-example
    text: |
      [MITM]
      hostname = %APPEND% *.example.com
```

Полный текст модуля, записанный прямо в конфигурации, строка без значения по умолчанию. Если указаны и `path`, и `text`, используется содержимое `text`.

## enabled {#enabled}

```yaml
modules:
  - name: example
    path: example.sgmodule
    enabled: false
```

Включён ли модуль, логическое значение, по умолчанию `true`. Если задано `false`, модуль всё равно читается, но его содержимое не объединяется с действующей конфигурацией, а удалённые файлы, на которые он ссылается, не загружаются.

## arguments {#arguments}

```{.yaml linenums="1"}
mitm:
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        host: api.example.com
        on: true
```

Таблица параметров, передаваемых модулю, — отображение, по умолчанию пустое; ключи — имена параметров, значения — присвоенные параметрам значения.

### Скалярные значения {#arguments-scalars}

Все значения сначала преобразуются в текст, а затем передаются модулю; скаляры YAML, такие как логические значения и числа, также преобразуются в своё текстовое представление.

### null {#arguments-null}

Если значение параметра равно `null`, передаётся пустая строка.

### Тип параметра {#arguments-type}

Тип, в котором параметр в итоге интерпретируется, определяется собственным объявлением модуля; подробнее см. описания форматов.

### Объявленные параметры, которые не указаны {#arguments-default}

Параметры, объявленные модулем, но не указанные здесь, принимают значения по умолчанию из объявления модуля.

## attachments {#attachments}

```yaml
modules:
  - name: example
    path: example.sgmodule
    attachments:
      clean.js: clean.js
```

Сопоставляет относительные пути, на которые ссылается модуль, с реальными файлами в каталоге ресурсов; по умолчанию пусто. Ключи — относительные пути, записанные в модуле, значения — имена файлов в `mitm/resources/` в домашнем каталоге.

### Ссылки по относительным путям {#attachments-references}

Ссылки по относительным путям — файлы скриптов, файлы данных Map Local, файлы jq, файлы наборов правил и т. п. — находят реальные файлы через эту таблицу.

### Ссылки по URL {#attachments-url-references}

Ссылки по URL, начинающиеся с `http://` или `https://`, ядро загружает автоматически; см. [Удалённые файлы](merge-order.md#remote-files-ready).

## module-policy {#module-policy}

```{.yaml linenums="1"}
mitm:
  module-policy:
    Proxy: 节点组名
```

`module-policy` находится в разделе `mitm` и действует на все модули. Он устанавливает соответствие имён политик модулей именам исходящих в конфигурации; по умолчанию пуст.

### Сопоставленные имена {#module-policy-mapped}

Если имя политики, встречающееся в правилах модуля, имеет здесь сопоставление, используется сопоставленная исходящая.

### Несопоставленные имена {#module-policy-unmapped}

Имя без сопоставления напрямую считается исходящей с тем же именем; если в конфигурации такой исходящей нет, правила, ссылающиеся на него, отбрасываются.

### Встроенные политики {#module-policy-builtins}

Эти встроенные политики действуют напрямую, минуя сопоставление `module-policy`: `DIRECT`, `REJECT`, `REJECT-DROP`, `REJECT-NO-DROP`, `REJECT-TINYGIF`, `REJECT-IMG`, `REJECT-DICT`, `REJECT-ARRAY`, `REJECT-200`, `REJECT-VIDEO`.

## module-language {#module-language}

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

`module-language` находится в разделе `mitm` и действует на все модули; строка, по умолчанию пустая. Переменная `LANGUAGE` в выражениях требований модулей читает заданное здесь значение; синтаксис см. в разделе [Выражения требований](requirement.md#requirement).

- [`.sgmodule` / `[Rewrite]` / `[rewrite_local]` / `.stoverride`](recognition.md)
- [Комментарии и ключи #!](meta.md)
- [`#!requirement`](requirement.md)
- [`modules`](merge-order.md)
