# SSH

通过 SSH 连接转发 TCP，仅承载 TCP。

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

必须，字符串。SSH 用户名。

## password

字符串。SSH 密码，与 `private-key` 二选一或同时填写。

## private-key

字符串。私钥内容（PEM 文本）或私钥文件路径。支持 RSA 等客户端密钥。

## private-key-passphrase

字符串。私钥的口令。

## host-key

字符串数组。预期的服务端主机公钥（`算法 base64` 形式）；留空则接受任意主机密钥。

## host-key-algorithms

字符串数组。允许的主机密钥算法，如 `ssh-ed25519`。
