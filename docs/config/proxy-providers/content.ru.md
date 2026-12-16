# Содержимое файла proxy-providers

Содержимое провайдера бывает трёх форматов, один файл использует только один из них. Скачанное по `http`, прочитанное через `file` и открытый текст после расшифровки age читаются одинаково:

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

* `yaml`: список `proxies` верхнего уровня, каждый элемент — узел, поля те же, что у [исходящего прокси](../proxies/index.md) в конфигурации.
* `uri`: по одной ссылке для обмена на строку, поле `proxies:` не нужно. Пустые и нераспознанные строки пропускаются, узлам с одинаковым именем автоматически добавляется суффикс для различения.

    Распознаваемые схемы: `ss`, `ssr`, `vmess`, `vless`, `trojan`, `hysteria`, `hysteria2` (включая формы `hy2` и `+realm`), `tuic`, `socks`, `socks5`, `socks5h`, `http`, `https`, `anytls`, `naive+https`, `naive+quic`, `mierus`.
* `base64`: всё содержимое — кодировка base64 списка `uri` (подойдёт стандартный или URL-safe алфавит), после декодирования читается в формате `uri`.

!!! note
    Список `uri` в форме `base64` — обычное содержимое, возвращаемое сервисами подписки.
