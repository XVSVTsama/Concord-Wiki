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

## <span class="concord-new-title">Четыре формата</span> {#formats}

### <span class="concord-new-field">Surge</span> {#format-surge}

```text
#!name=example
[MITM]
hostname = %APPEND% *.example.com
```

`.sgmodule`, текст с разделами, `#!arguments` объявляет аргументы. [Модули Surge](surge/index.md)

### <span class="concord-new-field">Loon</span> {#format-loon}

```text
[Rewrite]
```

Плагин: разделы Surge плюс `[Rewrite]`, `[Argument]` и строки нового стиля. [Плагины Loon](loon/index.md)

### <span class="concord-new-field">Quantumult X</span> {#format-quantumult-x}

```text
[rewrite_local]
```

Фрагмент: голые строки и разделы вида `[rewrite_local]`. [Фрагменты Quantumult X](quantumult-x/index.md)

### <span class="concord-new-field">Stash</span> {#format-stash}

```text
http:
```

`.stoverride`, YAML-переопределение. [Переопределения Stash](stash/index.md). Формат распознаётся по содержимому, см. [Распознавание формата](#recognition).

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

Ссылки URL `http://`/`https://` см. в [Удалённые файлы](#remote-files).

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

`module-language` пишется под `mitm` и действует на все модули. Строка, по умолчанию пусто. Переменная `LANGUAGE` выражений требования принимает это значение; см. [Выражения требования](#requirement).

## <span class="concord-new-field">Распознавание формата</span> {#recognition}

### <span class="concord-new-field">Stash</span> {#recognition-stash}

Нет строки вида `[…]`, читается как YAML, а верхний уровень содержит один из этих ключей: `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`, `hosts`

### <span class="concord-new-field">Loon</span> {#recognition-loon}

Присутствует один из этих разделов: `[Rewrite]`, `[Argument]`, `[Remote Rule]`, `[Plugin]`

### <span class="concord-new-field">Quantumult X</span> {#recognition-quantumult-x}

Присутствует один из этих разделов: `[rewrite_local]`, `[filter_local]`, `[task_local]`, `[rewrite_remote]`, `[filter_remote]`, `[server_remote]`. Или распознаваемая голая строка Quantumult X перед первым разделом.

### <span class="concord-new-field">Surge</span> {#recognition-surge}

Значение по умолчанию для остального текста с разделами.

### <span class="concord-new-field">Разделы между форматами</span> {#recognition-cross-format}

Разделы Surge также действуют в плагинах Loon. `[MITM]` также действует во фрагментах Quantumult X.

## <span class="concord-new-field">Комментарии и ключи `#!`</span> {#meta}

### <span class="concord-new-field">Строки комментариев</span> {#meta-comments}

```text
# …

; …
// …
```

### <span class="concord-new-field">Строки объявлений #!</span> {#meta-declarations}

### <span class="concord-new-field">#!name=example</span> {#meta-name}

Имя модуля.

### <span class="concord-new-field">#!desc=example</span> {#meta-desc}

Описание.

### <span class="concord-new-field">#!author=example</span> {#meta-author}

Автор.

### <span class="concord-new-field">#!icon=https://example.com/icon.png</span> {#meta-icon}

Значок.

### <span class="concord-new-field">#!homepage=https://example.com/</span> {#meta-homepage}

Домашняя страница.

### <span class="concord-new-field">#!category=example</span> {#meta-category}

Категория.

### <span class="concord-new-field">#!arguments-desc=example</span> {#meta-arguments-desc}

Описание аргументов.

### <span class="concord-new-field">#!system=iOS</span> {#meta-system}

Целевые системы

### <span class="concord-new-field">#!tag=example</span> {#meta-tag}

Категория Loon; категория, когда `#!category` не дан

### <span class="concord-new-field">Значения ключей</span> {#meta-values}

Для этих ключей первое непустое значение является значением. `\n` в значении — перевод строки.

## <span class="concord-new-field">Выражения требования</span> {#requirement}

```text
#!requirement=SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### <span class="concord-new-field">Условие выполняется</span> {#requirement-true}

Когда условие выполняется, модуль сохраняется.

### <span class="concord-new-field">Условие не выполняется</span> {#requirement-false}

Когда условие не выполняется, весь модуль пропускается.

### <span class="concord-new-field">&&</span> {#requirement-op-0}

```text
SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### <span class="concord-new-field">AND</span> {#requirement-op-1}

```text
SYSTEM == 'iOS' AND CORE_VERSION >= 20
```

### <span class="concord-new-field">||</span> {#requirement-op-2}

```text
SYSTEM == 'iOS' || SYSTEM == 'macOS'
```

### <span class="concord-new-field">OR</span> {#requirement-op-3}

```text
SYSTEM == 'iOS' OR SYSTEM == 'macOS'
```

### <span class="concord-new-field">!</span> {#requirement-op-4}

```text
!(SYSTEM == 'iOS')
```

### <span class="concord-new-field">NOT</span> {#requirement-op-5}

```text
NOT (SYSTEM == 'iOS')
```

### <span class="concord-new-field">()</span> {#requirement-op-6}

```text
(SYSTEM == 'iOS')
```

### <span class="concord-new-field">=</span> {#requirement-op-7}

```text
SYSTEM = 'iOS'
```

### <span class="concord-new-field">==</span> {#requirement-op-8}

```text
SYSTEM == 'iOS'
```

### <span class="concord-new-field">!=</span> {#requirement-op-9}

```text
SYSTEM != 'iOS'
```

### <span class="concord-new-field">&lt;&gt;</span> {#requirement-op-10}

```text
SYSTEM <> 'iOS'
```

### <span class="concord-new-field">&gt;</span> {#requirement-op-11}

```text
CORE_VERSION > 20
```

### <span class="concord-new-field">&lt;</span> {#requirement-op-12}

```text
CORE_VERSION < 20
```

### <span class="concord-new-field">&gt;=</span> {#requirement-op-13}

```text
CORE_VERSION >= 20
```

### <span class="concord-new-field">=&gt;</span> {#requirement-op-14}

```text
CORE_VERSION => 20
```

### <span class="concord-new-field">&lt;=</span> {#requirement-op-15}

```text
CORE_VERSION <= 20
```

### <span class="concord-new-field">=&lt;</span> {#requirement-op-16}

```text
CORE_VERSION =< 20
```

### <span class="concord-new-field">BEGINSWITH</span> {#requirement-op-17}

```text
LANGUAGE BEGINSWITH 'zh'
```

### <span class="concord-new-field">CONTAINS</span> {#requirement-op-18}

```text
LANGUAGE CONTAINS 'Hans'
```

### <span class="concord-new-field">ENDSWITH</span> {#requirement-op-19}

```text
LANGUAGE ENDSWITH 'Hans'
```

### <span class="concord-new-field">LIKE</span> {#requirement-op-20}

```text
LANGUAGE LIKE 'zh*'
```

`*` и `?` — подстановочные знаки.

### <span class="concord-new-field">MATCHES</span> {#requirement-op-21}

```text
LANGUAGE MATCHES 'zh.*'
```

Регулярное выражение, совпадение всей строки.

### <span class="concord-new-field">SYSTEM</span> {#system}

```text
SYSTEM == 'iOS'
```

В этих системах это соответствующее имя системы: macOS, iOS, tvOS В других системах сравнения на равенство с этими тремя именами систем никогда не выполняются.

### <span class="concord-new-field">LANGUAGE</span> {#language}

```text
LANGUAGE == 'zh-Hans'
```

Значение `module-language`

### <span class="concord-new-field">CORE_VERSION</span> {#core-version}

```text
CORE_VERSION >= 20
```

Участвует в числовых сравнениях; результат сравнения участвует в решении, сохраняется ли модуль или строка

### <span class="concord-new-field">SYSTEM_VERSION</span> {#system-version}

```text
SYSTEM_VERSION == '17'
```

Сравнения на равенство с непустыми строками не выполняются

### <span class="concord-new-field">DEVICE_MODEL</span> {#device-model}

```text
DEVICE_MODEL == 'example'
```

### <span class="concord-new-field">DEVICE_NAME</span> {#device-name}

```text
DEVICE_NAME == 'example'
```

### <span class="concord-new-field">Требования строки</span> {#line-requirement}

Требование строки решает, сохраняется ли эта строка: сохраняется, когда условие выполняется, и пропускается, когда не выполняется.

#### <span class="concord-new-field">#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com</span> {#line-requirement-0}

```text
#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com
```

#### <span class="concord-new-field">hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'</span> {#line-requirement-1}

```text
hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'
```

` //!REQUIREMENT SYSTEM == 'iOS'` — также форма

#### <span class="concord-new-field">hostname = %APPEND% *.example.com #!IOS-ONLY</span> {#line-requirement-2}

```text
hostname = %APPEND% *.example.com #!IOS-ONLY
hostname = %APPEND% *.example.com #!MACOS-ONLY
hostname = %APPEND% *.example.com #!TVOS-ONLY
```

Сохраняется только на iOS; `#!MACOS-ONLY` и `#!TVOS-ONLY` аналогично, а системные маркеры могут также начинаться с `//!`

## <span class="concord-new-field">Порядок слияния</span> {#merge-order}

В объединённом результате модули следуют порядку `modules`. Правила модулей стоят перед собственными правилами конфигурации; наборы правил модулей в объединённом результате — провайдеры правил. Строки `%INSERT%` у `hostname` стоят после `hostname` конфигурации, перед добавленными строками других модулей. Строки `%APPEND%` и без маркера у `hostname` стоят после `hostname` конфигурации и всех строк `%INSERT%`. `hostname-disabled`, `client-source-address` и хосты, освобождённые от проверки, стоят после соответствующих списков конфигурации. Строки перезаписи, Map Local и строки скриптов стоят после собственных строк конфигурации. Записи `nameserver-policy` и `hosts` перекрывают записи конфигурации для того же домена; между модулями поздние перекрывают ранние. Списки DNS (`nameserver` и подобное) стоят перед списком конфигурации, после него или заменяют его; см. страницы форматов. Если какой-либо модуль включает `h2`, объединённый `h2` включён.

## <span class="concord-new-field">Удалённые файлы</span> {#remote-files}

скрипты, файлы Map Local, файлы jq

### <span class="concord-new-field">Когда готов</span> {#remote-files-ready}

Когда удалённый файл готов, ссылающаяся на него строка действует.

### <span class="concord-new-field">Когда MITM выключен</span> {#remote-files-mitm-off}

Когда MITM выключен, удалённые файлы не загружаются.
