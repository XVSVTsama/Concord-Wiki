# proxy-providers 文件内容

集合文件共有三种写法，同一份内容只用其中一种格式。无论来自 `http` 下载、`file` 读取，还是 age 解密后的明文，都按下面的规则解析：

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

顶层必须是 `proxies` 列表，列表中的每一项描述一个节点，字段写法与配置里的[出站代理](../proxies/index.md)一致。

## uri

每行一个分享链接；整份内容不需要 `proxies:` 字段。空行和无法识别的行会被跳过；遇到重名节点时，会追加数字后缀加以区分。

可识别的 scheme 有：`ss`、`ssr`、`vmess`、`vless`、`trojan`、`hysteria`、`hysteria2`（含 `hy2` 与 `+realm` 形式）、`tuic`、`socks`、`socks5`、`socks5h`、`http`、`https`、`anytls`、`naive+https`、`naive+quic`、`mierus`。

## base64

把整个 `uri` 列表做 base64 编码（标准字母表与 URL-safe 字母表都接受）；解码后的文本再按 `uri` 规则逐行解析。
