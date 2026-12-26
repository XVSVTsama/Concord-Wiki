# SSH


```{.yaml linenums="1"}
proxies:
- name: "ssh-out"
  type: ssh
  server: 127.0.0.1
  port: 22
  username: root
  # password: "password"
  # private-key: |
  #   -----BEGIN OPENSSH PRIVATE KEY-----
  #   ...
  #   -----END OPENSSH PRIVATE KEY-----
  # private-key-passphrase: "password"
  # host-key:
  # - "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI..."
  # host-key-algorithms:
  # - ssh-ed25519
```

[通用字段](./index.md)

## username

必填，SSH 登录用户名。

## password

SSH 登录密码。可以与 `private-key` 只填一个，也可以两者都填。

## private-key

客户端私钥，可直接写 PEM 文本，也可给出私钥文件路径。支持 RSA 等常见客户端密钥类型。

## private-key-passphrase

解锁该私钥所需的口令。

## host-key

预先约定的服务端主机公钥，以字符串数组给出。每一项会按 `authorized_keys` 风格的文本读取：跳过空行和以 `#` 开头的行，去掉前面的选项或 `known_hosts` 前缀，取其中第一个可解析的公钥，base64 字段按 Go `StdEncoding` 规则解码。留空时不对主机密钥做限制。

## host-key-algorithms

允许接受的主机密钥算法列表（字符串数组），例如 `ssh-ed25519`。RSA 算法名以及算法解析器拒绝的未知名称会被忽略并在 info 级别记录；带域名后缀的名称（例如厂商扩展或证书类型）会保留用于握手协商。只有过滤后什么都不剩时才会拒绝该列表，例如只写 RSA 名称时仍会报告不支持 RSA。SSH 主机密钥不支持 RSA（现代服务器通常提供 ed25519）；客户端 RSA 密钥仍受支持。
