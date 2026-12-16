---
description: "Модули MITM в Concord: распознавание четырёх форматов Surge, Loon, Quantumult X и Stash, порядок слияния и module-policy."
---

# <span class="concord-new-title">Модули</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#index}

`mitm.modules` перечисляет модули. Concord читает модули форматов Surge,
Loon, Quantumult X и Stash.

Пример `path`:

```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: example
      path: example.sgmodule
```

Пример `text`:

```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: inline-example
      text: |
        [MITM]
        hostname = %APPEND% *.example.com
```

Даётся одно из `path` и `text`.

## <span class="concord-new-title">Четыре формата</span> {#formats}

### <span class="concord-new-field">Surge</span> {#format-surge}

`.sgmodule`, текст с разделами, `#!arguments` объявляет аргументы. [Модули Surge](surge/index.md)

```text
#!name=example
[MITM]
hostname = %APPEND% *.example.com
```

### <span class="concord-new-field">Loon</span> {#format-loon}

Плагин: разделы Surge плюс `[Rewrite]`, `[Argument]` и строки нового стиля. [Плагины Loon](loon/index.md)

```text
[Rewrite]
```

### <span class="concord-new-field">Quantumult X</span> {#format-quantumult-x}

Фрагмент: голые строки и разделы вида `[rewrite_local]`. [Фрагменты Quantumult X](quantumult-x/index.md)

```text
[rewrite_local]
```

### <span class="concord-new-field">Stash</span> {#format-stash}

`.stoverride`, YAML-переопределение. [Переопределения Stash](stash/index.md)

```text
http:
```

Формат распознаётся по содержимому, см.
[Распознавание формата](#recognition).

## <span class="concord-new-field">name</span> {#name}

Имя модуля, строка, по умолчанию пусто, уникально среди модулей.

```yaml
modules:
  - name: example
    path: example.sgmodule
```

## <span class="concord-new-field">path</span> {#path}

Путь файла модуля, строка без значения по умолчанию, относительно
каталога `mitm/` в домашнем каталоге.

```yaml
modules:
  - name: example
    path: example.sgmodule
```

## <span class="concord-new-field">text</span> {#text}

Полный текст модуля, строка без значения по умолчанию, записанный прямо
в конфигурации; пример — в начале страницы.

```yaml
modules:
  - name: inline-example
    text: |
      [MITM]
      hostname = %APPEND% *.example.com
```

Альтернатива `path`; если даны оба, `text` имеет приоритет.

## <span class="concord-new-field">enabled</span> {#enabled}

Включён ли модуль, логическое значение, по умолчанию включён (`true`).

```yaml
modules:
  - name: example
    path: example.sgmodule
    enabled: false
```

Когда выключен (`false`), содержимое модуля не сливается, а удалённые
файлы, на которые он ссылается, не загружаются.

## <span class="concord-new-field">arguments</span> {#arguments}

Значения аргументов, передаваемые модулю, отображение, по умолчанию
пусто. Ключи — имена аргументов, значения — данные им значения.

Значения — значения аргументов в текстовой форме: скаляры YAML, такие
как логические значения и числа, учитываются в их текстовой форме, а
`null` даёт пустое значение аргумента. Тип аргумента задаёт собственное
объявление модуля; см. страницы
форматов. Объявленный аргумент, не данный здесь, берёт
объявленное значение по умолчанию.

```{.yaml linenums="1"}
mitm:
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        host: api.example.com
        on: true
```

## <span class="concord-new-field">attachments</span> {#attachments}

Сопоставление относительных путей, на которые ссылается модуль, файлам в
каталоге ресурсов, по умолчанию пусто. Ключи — относительные пути, как
они записаны в модуле; значения — имена файлов в `mitm/resources/` в
домашнем каталоге.

```yaml
modules:
  - name: example
    path: example.sgmodule
    attachments:
      clean.js: clean.js
```

Ссылки по относительным путям из скриптов, файлов Map Local, файлов jq,
наборов правил и подобного соответствуют настоящим файлам через это
сопоставление. Ссылки URL `http://`/`https://` описаны в разделе
[Удалённые файлы](#remote-files).

## <span class="concord-new-field">module-policy</span> {#module-policy}

`module-policy` пишется под `mitm` и действует на все модули.
Сопоставление имён политик модулей именам исходящих подключений
конфигурации, по умолчанию пусто.

Имя политики в правиле модуля через это сопоставление соответствует
имени исходящего подключения в конфигурации; несопоставленные имена
соответствуют исходящим подключениям с тем же именем. Встроенные
политики, такие как `DIRECT` и `REJECT`, не сопоставляются.

```{.yaml linenums="1"}
mitm:
  module-policy:
    Proxy: имя-группы-прокси
```

## <span class="concord-new-field">module-language</span> {#module-language}

`module-language` пишется под `mitm` и действует на все модули.
Строка, по умолчанию пусто. Переменная `LANGUAGE` выражений требования
принимает это значение; см. [Выражения требования](#requirement).

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

## <span class="concord-new-field">Распознавание формата</span> {#recognition}

Формат распознаётся по содержимому:

### <span class="concord-new-field">Stash</span> {#recognition-stash}

Нет строки вида `[…]`, читается как YAML, и верхний уровень содержит одно из `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns` или `hosts`

```text
http:
```

### <span class="concord-new-field">Loon</span> {#recognition-loon}

Присутствует одно из `[Rewrite]`, `[Argument]`, `[Remote Rule]` или `[Plugin]`

```text
[Rewrite]
```

### <span class="concord-new-field">Quantumult X</span> {#recognition-quantumult-x}

Присутствует одно из `[rewrite_local]`, `[filter_local]`, `[task_local]`, `[rewrite_remote]`, `[filter_remote]` или `[server_remote]`, либо распознаваемая голая строка Quantumult X перед первым разделом

```text
[rewrite_local]
```

### <span class="concord-new-field">Surge</span> {#recognition-surge}

Значение по умолчанию для остального текста с разделами

```text
[MITM]
```

Разделы Surge так же действуют в плагинах Loon, а `[MITM]` так же
действует во фрагментах Quantumult X.

## <span class="concord-new-field">Комментарии и ключи `#!`</span> {#meta}

В тексте с разделами пустые строки не дают записей. Строки, начинающиеся
с `#`, `;` или `//`, — комментарии; строки, начинающиеся с `#!`, —
объявления, как ниже и на страницах форматов.

```text
# …
; …
// …
#!name=example
```

### <span class="concord-new-field">#!name=example</span> {#meta-name}

Имя модуля.

```text
#!name=example
```

### <span class="concord-new-field">#!desc=example</span> {#meta-desc}

Описание.

```text
#!desc=example
```

### <span class="concord-new-field">#!author=example</span> {#meta-author}

Автор.

```text
#!author=example
```

### <span class="concord-new-field">#!icon=https://example.com/icon.png</span> {#meta-icon}

Значок.

```text
#!icon=https://example.com/icon.png
```

### <span class="concord-new-field">#!homepage=https://example.com/</span> {#meta-homepage}

Домашняя страница.

```text
#!homepage=https://example.com/
```

### <span class="concord-new-field">#!category=example</span> {#meta-category}

Категория.

```text
#!category=example
```

### <span class="concord-new-field">#!arguments-desc=example</span> {#meta-arguments-desc}

Описание аргументов.

```text
#!arguments-desc=example
```

### <span class="concord-new-field">#!system=iOS</span> {#meta-system}

Целевые системы

```text
#!system=iOS
```

### <span class="concord-new-field">#!tag=example</span> {#meta-tag}

Категория Loon; категория, когда `#!category` не дан

```text
#!tag=example
```

Для этих ключей первое непустое значение является значением, а
`\n` в значении — перевод строки.

## <span class="concord-new-field">Выражения требования</span> {#requirement}

`#!requirement` — выражение требования. Когда условие выполняется,
модуль сохраняется; когда не выполняется, весь модуль пропускается.

```text
#!requirement=SYSTEM == 'iOS' && CORE_VERSION >= 20
```

Синтаксис выражений:

### <span class="concord-new-field">&&</span> {#requirement-op-0}

Логика: `&&`/`AND`, `\|\|`/`OR`, `!`/`NOT`, скобки

```text
SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### <span class="concord-new-field">AND</span> {#requirement-op-1}

Логика: `&&`/`AND`, `\|\|`/`OR`, `!`/`NOT`, скобки

```text
SYSTEM == 'iOS' AND CORE_VERSION >= 20
```

### <span class="concord-new-field">||</span> {#requirement-op-2}

Логика: `&&`/`AND`, `\|\|`/`OR`, `!`/`NOT`, скобки

```text
SYSTEM == 'iOS' || SYSTEM == 'macOS'
```

### <span class="concord-new-field">OR</span> {#requirement-op-3}

Логика: `&&`/`AND`, `\|\|`/`OR`, `!`/`NOT`, скобки

```text
SYSTEM == 'iOS' OR SYSTEM == 'macOS'
```

### <span class="concord-new-field">!</span> {#requirement-op-4}

Логика: `&&`/`AND`, `\|\|`/`OR`, `!`/`NOT`, скобки

```text
!(SYSTEM == 'iOS')
```

### <span class="concord-new-field">NOT</span> {#requirement-op-5}

Логика: `&&`/`AND`, `\|\|`/`OR`, `!`/`NOT`, скобки

```text
NOT (SYSTEM == 'iOS')
```

### <span class="concord-new-field">()</span> {#requirement-op-6}

Логика: `&&`/`AND`, `\|\|`/`OR`, `!`/`NOT`, скобки

```text
(SYSTEM == 'iOS')
```

### <span class="concord-new-field">=</span> {#requirement-op-7}

Сравнение: `=`, `==`, `!=`, `<>`, `>`, `<`, `>=`, `=>`, `<=`, `=<`

```text
SYSTEM = 'iOS'
```

### <span class="concord-new-field">==</span> {#requirement-op-8}

Сравнение: `=`, `==`, `!=`, `<>`, `>`, `<`, `>=`, `=>`, `<=`, `=<`

```text
SYSTEM == 'iOS'
```

### <span class="concord-new-field">!=</span> {#requirement-op-9}

Сравнение: `=`, `==`, `!=`, `<>`, `>`, `<`, `>=`, `=>`, `<=`, `=<`

```text
SYSTEM != 'iOS'
```

### <span class="concord-new-field">&lt;&gt;</span> {#requirement-op-10}

Сравнение: `=`, `==`, `!=`, `<>`, `>`, `<`, `>=`, `=>`, `<=`, `=<`

```text
SYSTEM <> 'iOS'
```

### <span class="concord-new-field">&gt;</span> {#requirement-op-11}

Сравнение: `=`, `==`, `!=`, `<>`, `>`, `<`, `>=`, `=>`, `<=`, `=<`

```text
CORE_VERSION > 20
```

### <span class="concord-new-field">&lt;</span> {#requirement-op-12}

Сравнение: `=`, `==`, `!=`, `<>`, `>`, `<`, `>=`, `=>`, `<=`, `=<`

```text
CORE_VERSION < 20
```

### <span class="concord-new-field">&gt;=</span> {#requirement-op-13}

Сравнение: `=`, `==`, `!=`, `<>`, `>`, `<`, `>=`, `=>`, `<=`, `=<`

```text
CORE_VERSION >= 20
```

### <span class="concord-new-field">=&gt;</span> {#requirement-op-14}

Сравнение: `=`, `==`, `!=`, `<>`, `>`, `<`, `>=`, `=>`, `<=`, `=<`

```text
CORE_VERSION => 20
```

### <span class="concord-new-field">&lt;=</span> {#requirement-op-15}

Сравнение: `=`, `==`, `!=`, `<>`, `>`, `<`, `>=`, `=>`, `<=`, `=<`

```text
CORE_VERSION <= 20
```

### <span class="concord-new-field">=&lt;</span> {#requirement-op-16}

Сравнение: `=`, `==`, `!=`, `<>`, `>`, `<`, `>=`, `=>`, `<=`, `=<`

```text
CORE_VERSION =< 20
```

### <span class="concord-new-field">BEGINSWITH</span> {#requirement-op-17}

Строки: `BEGINSWITH`, `CONTAINS`, `ENDSWITH`, `LIKE` (подстановочные знаки `*`, `?`), `MATCHES` (регулярное выражение, сопоставление всей строки)

```text
LANGUAGE BEGINSWITH 'zh'
```

### <span class="concord-new-field">CONTAINS</span> {#requirement-op-18}

Строки: `BEGINSWITH`, `CONTAINS`, `ENDSWITH`, `LIKE` (подстановочные знаки `*`, `?`), `MATCHES` (регулярное выражение, сопоставление всей строки)

```text
LANGUAGE CONTAINS 'Hans'
```

### <span class="concord-new-field">ENDSWITH</span> {#requirement-op-19}

Строки: `BEGINSWITH`, `CONTAINS`, `ENDSWITH`, `LIKE` (подстановочные знаки `*`, `?`), `MATCHES` (регулярное выражение, сопоставление всей строки)

```text
LANGUAGE ENDSWITH 'Hans'
```

### <span class="concord-new-field">LIKE</span> {#requirement-op-20}

Строки: `BEGINSWITH`, `CONTAINS`, `ENDSWITH`, `LIKE` (подстановочные знаки `*`, `?`), `MATCHES` (регулярное выражение, сопоставление всей строки)

```text
LANGUAGE LIKE 'zh*'
```

### <span class="concord-new-field">MATCHES</span> {#requirement-op-21}

Строки: `BEGINSWITH`, `CONTAINS`, `ENDSWITH`, `LIKE` (подстановочные знаки `*`, `?`), `MATCHES` (регулярное выражение, сопоставление всей строки)

```text
LANGUAGE MATCHES 'zh.*'
```

Значения переменных в сравнениях таковы.

### <span class="concord-new-field">SYSTEM</span> {#system}

Соответствующее имя системы на macOS, iOS или tvOS; на других системах сравнения на равенство с этими тремя именами систем не выполняются

```text
SYSTEM == 'iOS'
```

### <span class="concord-new-field">LANGUAGE</span> {#language}

Значение `module-language`

```text
LANGUAGE == 'zh-Hans'
```

### <span class="concord-new-field">CORE_VERSION</span> {#core-version}

Участвует в числовых сравнениях; результат сравнения участвует в решении, сохраняется ли модуль или строка

```text
CORE_VERSION >= 20
```

### <span class="concord-new-field">SYSTEM_VERSION</span> {#system-version}

Сравнения на равенство с непустыми строками не выполняются

```text
SYSTEM_VERSION == '17'
```

### <span class="concord-new-field">DEVICE_MODEL</span> {#device-model}

Сравнения на равенство с непустыми строками не выполняются

```text
DEVICE_MODEL == 'example'
```

### <span class="concord-new-field">DEVICE_NAME</span> {#device-name}

Сравнения на равенство с непустыми строками не выполняются

```text
DEVICE_NAME == 'example'
```

### <span class="concord-new-field">Требования строки</span> {#line-requirement}

Требование строки решает, сохраняется ли эта строка: сохраняется,
когда условие выполняется, и пропускается, когда не выполняется.

#### <span class="concord-new-field">#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com</span> {#line-requirement-0}

Форма в начале строки; выражение заключается в двойные кавычки, когда содержит пробелы

```text
#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com
```

#### <span class="concord-new-field">hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'</span> {#line-requirement-1}

Форма в конце строки; ` //!REQUIREMENT SYSTEM == 'iOS'` — также форма

```text
hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'
```

#### <span class="concord-new-field">hostname = %APPEND% *.example.com #!IOS-ONLY</span> {#line-requirement-2}

Сохраняется только на iOS; `#!MACOS-ONLY` и `#!TVOS-ONLY` аналогично, а системные маркеры могут также начинаться с `//!`

```text
hostname = %APPEND% *.example.com #!IOS-ONLY
hostname = %APPEND% *.example.com #!MACOS-ONLY
hostname = %APPEND% *.example.com #!TVOS-ONLY
```

## <span class="concord-new-field">Порядок слияния</span> {#merge-order}

В объединённом результате модули следуют порядку `modules`. Итоговые
позиции содержимого модулей относительно собственного содержимого
конфигурации таковы:

- Правила модулей стоят перед собственными правилами конфигурации;
  наборы правил модулей в объединённом результате — провайдеры правил.
- Строки `%INSERT%` у `hostname` стоят после `hostname` конфигурации,
  перед добавленными строками других модулей.
- Строки `%APPEND%` и без маркера у `hostname` стоят после `hostname`
  конфигурации и всех строк `%INSERT%`.
- `hostname-disabled`, `client-source-address` и хосты, освобождённые
  от проверки, стоят после соответствующих списков конфигурации.
- Строки перезаписи, Map Local и строки скриптов стоят после
  собственных строк конфигурации.
- Записи `nameserver-policy` и `hosts` перекрывают записи
  конфигурации для того же домена; между модулями поздние перекрывают
  ранние.
- Списки DNS (`nameserver` и подобное) стоят перед списком
  конфигурации, после него или заменяют его; см. страницы форматов.

Если какой-либо модуль включает `h2`, объединённый `h2` включён.

## <span class="concord-new-field">Удалённые файлы</span> {#remote-files}

Когда удалённый файл, на который ссылается модуль (скрипты, файлы Map
Local, файлы jq и подобное), готов, ссылающаяся на него строка
действует. Когда MITM выключен, удалённые файлы не загружаются.
