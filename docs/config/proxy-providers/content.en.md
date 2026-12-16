# proxy-providers File Content

Provider content comes in three formats, and a file uses only one of them. Content downloaded via `http`, read via `file`, and plaintext after age decryption are all read this way:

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

* `yaml`: a top-level `proxies` list, where each item is a node with the same fields as an [outbound proxy](../proxies/index.md) in the configuration.
* `uri`: one share link per line, with no `proxies:` field needed. Empty lines and unrecognized lines are skipped, and nodes with the same name are distinguished by an automatically added suffix.

    Recognized schemes: `ss`, `ssr`, `vmess`, `vless`, `trojan`, `hysteria`, `hysteria2` (including the `hy2` and `+realm` forms), `tuic`, `socks`, `socks5`, `socks5h`, `http`, `https`, `anytls`, `naive+https`, `naive+quic`, `mierus`.
* `base64`: the whole content is the base64 encoding of a `uri` list (either the standard or the URL-safe alphabet), decoded and then read in `uri` format.

!!! note
    A `uri` list in `base64` form is the content commonly returned by subscription services.
