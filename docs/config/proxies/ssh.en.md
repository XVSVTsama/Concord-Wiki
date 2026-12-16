# SSH

TCP only.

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

[Common fields](./index.md)

## username

Required. SSH username.

## password

SSH password. Use either this or `private-key`, or both.

## private-key

Private key content (PEM text) or a path to a private key file. RSA and other client keys are supported.

## private-key-passphrase

Passphrase for the private key.

## host-key

Expected server host public keys (array of strings, in `algorithm base64` form). If empty, any host key is accepted.

## host-key-algorithms

Allowed host key algorithms (array of strings), e.g. `ssh-ed25519`.
