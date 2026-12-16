# proxy-providers 文件内容

集合内容有三种格式，一个文件只使用其中一种。`http` 下载、`file` 读取与 age 解密后的明文均按此读取：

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

* `yaml`：顶层 `proxies` 列表，每项为一个节点，字段与配置中的[出站代理](../proxies/index.md)相同。
* `uri`：每行一个分享链接，不需要 `proxies:` 字段。空行与无法识别的行跳过，同名节点自动加后缀区分。

    识别的 scheme：`ss`、`ssr`、`vmess`、`vless`、`trojan`、`hysteria`、`hysteria2`（含 `hy2` 与 `+realm` 形式）、`tuic`、`socks`、`socks5`、`socks5h`、`http`、`https`、`anytls`、`naive+https`、`naive+quic`、`mierus`。
* `base64`：整份内容为 `uri` 列表的 base64 编码（标准或 URL-safe 字母表均可），解码后按 `uri` 格式读取。

!!! note
    `base64` 形式的 `uri` 列表即订阅服务常见的返回内容。
