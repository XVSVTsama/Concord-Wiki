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

[Common Fields](./index.md)

## username

Required; the SSH login username.

## password

SSH login password. Either this or `private-key`, or both, may be provided.

## private-key

Client private key; can be written directly as PEM text or given as a path to a private key file. Supports common client key types such as RSA.

## private-key-passphrase

Passphrase needed to unlock the private key.

## host-key

Pre-agreed server host public keys, given as a string array. Each entry is read as `authorized_keys`-style text: blank lines and lines starting with `#` are skipped, leading options or a `known_hosts` prefix are dropped, the first parseable public key is taken, and its base64 key field is decoded with Go's `StdEncoding` rules. If left empty, host keys are not restricted.

## host-key-algorithms

List of allowed host key algorithms (string array), e.g. `ssh-ed25519`. RSA algorithm names and unknown names rejected by the algorithm parser are ignored and noted at `info`; names with a domain suffix (such as vendor extensions or certificate types) stay in the list for handshake negotiation. The list is rejected only when nothing remains after filtering; a list of only RSA names still reports RSA as unsupported. SSH RSA host keys are not supported (modern servers offer ed25519); RSA client keys are still supported.
