# SSH

Поддерживается только TCP.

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

[Общие поля](./index.md)

## username

Обязательное поле. Имя пользователя SSH.

## password

Пароль SSH. Используется вместо `private-key` или вместе с ним.

## private-key

Содержимое закрытого ключа (текст PEM) или путь к файлу закрытого ключа. Поддерживаются RSA и другие клиентские ключи.

## private-key-passphrase

Парольная фраза закрытого ключа.

## host-key

Ожидаемые открытые ключи хоста сервера (массив строк в формате `алгоритм base64`). Если поле пусто, принимается любой ключ хоста.

## host-key-algorithms

Разрешённые алгоритмы ключей хоста (массив строк), например `ssh-ed25519`.
