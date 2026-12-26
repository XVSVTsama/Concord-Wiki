# Содержимое файла proxy-providers

Есть три способа записи файла провайдера, и одни и те же данные используют только один из них. Содержимое, скачанное по `http`, прочитанное через `file` или полученное как открытый текст после расшифровки age, разбирается по следующим правилам:

=== "yaml"
    ```{.yaml linenums="1"}
    proxies:
    - name: "ss1"
      type: ss
      server: server
      port: 443
      cipher: chacha20-ietf-poly1305
      password: "password"
    - name: "ss2"
      type: ss
      server: server
      port: 443
      cipher: chacha20-ietf-poly1305
      password: "password"
    ```

=== "uri"
    ```{.yaml linenums="1"}
    ss://YWVzLTI1Ni1nY206bWV0YUAxMjcuMC4wLjE6NDQz#home
    vmess://eyJhZGQiOiIxMjcuMC4wLjEiLCJhaWQiOiIwIiwiYWxwbiI6IiIsImZwIjoiIiwiaG9zdCI6IiIsImlkIjoiMTIyMzQ1Njc4OSIsIm5ldCI6InRjcCIsInBhdGgiOiIiLCJwb3J0IjoiNDQzIiwicHMiOiJ2bWVzcyIsInNjeSI6ImF1dG8iLCJzbmkiOiIiLCJ0bHMiOiIiLCJ0eXBlIjoibm9uZSIsInYiOiIyIn0=
    ```

=== "base64"
    ```{.text linenums="1"}
    c3M6Ly9ZV1Z6TFRJMU5pMW5ZMjA2YldWMFlVQXhNamN1TUM0d0xqRTZORFF6I2hvbWUKdm1lc3M6Ly9leUpoWkdRaU9pSXhNamN1TUM0d0xqRWlMQ0poYVdRaU9pSXdJaXdpWVd4d2JpSTZJaUlzSW1ad0lqb2lJaXdpYUc5emRDSTZJaUlzSW1sa0lqb2lNVEl5TXpRMU5qYzRPU0lzSW01bGRDSTZJblJqY0NJc0luQmhkR2dpT2lJaUxDSndiM0owSWpvaU5EUXpJaXdpY0hNaU9pSjJiV1Z6Y3lJc0luTmplU0k2SW1GMWRHOGlMQ0p6Ym1raU9pSWlMQ0owYkhNaU9pSWlMQ0owZVhCbElqb2libTl1WlNJc0luWWlPaUl5SW4wPQ==
    ```

## yaml

Верхний уровень должен быть списком `proxies`; каждый элемент списка описывает узел, а синтаксис полей совпадает с [исходящим прокси](../proxies/index.md) в конфигурации.

## uri

По одной ссылке для обмена на строку; содержимому не нужно поле `proxies:`. Пустые и нераспознанные строки пропускаются; при совпадении имён узлов добавляется числовой суффикс для различения.

Распознаваемые схемы: `ss`, `ssr`, `vmess`, `vless`, `trojan`, `hysteria`, `hysteria2` (включая формы `hy2` и `+realm`), `tuic`, `socks`, `socks5`, `socks5h`, `http`, `https`, `anytls`, `naive+https`, `naive+quic`, `mierus`.

## base64

Весь список `uri` кодируется в base64 (принимаются и стандартный алфавит, и URL-safe); декодированный текст затем построчно разбирается по правилам `uri`.