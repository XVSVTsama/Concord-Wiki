# Содержимое файла rule-providers

Провайдеры правил по `behavior` делятся на `classical`, `domain`, `ipcidr`, а по `format` — на `yaml`, `text`, `mrs`, `domain-set`.

В `yaml` элементы перечисляются построчно под ключом `payload:` (или `rules:`). В `text` и `domain-set` перечисление построчное, пустые строки и строки, начинающиеся с `#`, `//`, пропускаются. `mrs` — бинарный формат, используется только для `domain` и `ipcidr`.

## classical

Элемент `classical` — условная часть [правила маршрутизации](../rules/index.md) без цели, например `DOMAIN-SUFFIX,google.com`. Цель определяется правилом `RULE-SET`, которое на него ссылается.

Элементы могут иметь дополнительные параметры `no-resolve`, `src`, `extended-matching`. Внутри логических правил распознаются только `no-resolve`, `src`.

Поддерживаемые типы правил те же, что в `rules`, но `MATCH`, `SUB-RULE`, `SCRIPT` встречаться не могут, в том числе внутри логических правил.

`RULE-SET` не может быть отдельным элементом, только внутри `AND` / `OR` / `NOT`, а провайдер, на который он ссылается, должен объявлять `behavior: domain` или `ipcidr`.

Нераспознанные элементы пропускаются с предупреждением, остальные действуют как обычно.

=== "yaml"
    ```{.yaml linenums="1"}
    payload:
    - DOMAIN-SUFFIX,google.com
    - DOMAIN-KEYWORD,google
    - DOMAIN,ad.com
    - SRC-IP-CIDR,192.168.1.201/32
    - IP-CIDR,127.0.0.0/8
    - GEOIP,CN
    - DST-PORT,80
    - SRC-PORT,7777
    ```

=== "text"
    ```text
    DOMAIN-SUFFIX,google.com
    DOMAIN-KEYWORD,google
    DOMAIN,ad.com
    SRC-IP-CIDR,192.168.1.201/32
    IP-CIDR,127.0.0.0/8
    GEOIP,CN
    DST-PORT,80
    SRC-PORT,7777
    ```

## domain

Элемент `domain` — шаблон домена с подстановочными знаками:

- `books.itunes.apple.com` совпадает только с самим этим доменом;
- `+.example.com` совпадает с `example.com` и всеми его поддоменами;
- `.blogger.com` совпадает только с поддоменами `blogger.com`, не включая сам `blogger.com`;
- `*` в `*.example.com` совпадает только с одним уровнем, например `www.example.com`, но не с `a.b.example.com` и не с самим `example.com`; `*` должна занимать целый уровень, так `*.*.microsoft.com` совпадает с двумя уровнями.

Нераспознанные элементы пропускаются с предупреждением, остальные действуют как обычно.

=== "yaml"
    ```{.yaml linenums="1"}
    payload:
    - '.blogger.com'
    - '*.*.microsoft.com'
    - 'books.itunes.apple.com'
    ```

=== "text"
    ```text
    .blogger.com
    *.*.microsoft.com
    books.itunes.apple.com
    ```

### domain-set

`format: domain-set` совпадает с провайдером `domain` в формате `text`, с одним отличием: строка, начинающаяся с `.`, охватывает также сам домен, то есть `.example.com` эквивалентна `+.example.com` в `text`.

## ipcidr

Элемент `ipcidr` — IP-сеть с длиной префикса, IPv4 и IPv6, например `10.0.0.1/32`. Голые IP не распознаются, только при выводе при опущенном `behavior`, см. ниже.

Нераспознанные элементы пропускаются с предупреждением, остальные действуют как обычно.

=== "yaml"
    ```{.yaml linenums="1"}
    payload:
    - '192.168.1.0/24'
    - '10.0.0.1/32'
    ```

=== "text"
    ```text
    192.168.1.0/24
    10.0.0.1/32
    ```

## При опущенных behavior и format

`behavior` и `format` можно опустить, они выводятся из содержимого:

- Формат: заголовок файла `.mrs` распознаётся как `mrs`, наличие ключа `payload:` или `rules:` — как `yaml`, остальное — как `text`; `domain-set` не выводится, его нужно указывать явно. При опущенном `format` распознаются также потоковая запись `payload: [a.com, b.com]` и запись JSON; при явно указанном `format: yaml` распознаются только построчные элементы `- элемент`. Содержимое, начинающееся с `<`, и отображения YAML без ключа `payload:` / `rules:` отклоняются.
- Поведение: элементы-строки правил — `classical`, но если все они `DOMAIN` и `DOMAIN-SUFFIX` со значениями plain domain, то `domain` (значение вида `DOMAIN-SUFFIX,+.example.com` или `DOMAIN,*.example.com` не plain domain и выводится как `classical`), а если все `IP-CIDR` и `IP-CIDR6` с длиной префикса, то `ipcidr` (голый IP вида `IP-CIDR,10.0.0.1` без длины префикса выводится как `classical`); строки голых доменов образуют провайдер `domain`, строки голых сетей и голых IP — провайдер `ipcidr`; при их смешении совпадают и домены, и сети, а выведенный `behavior` записывается как `classical`.
