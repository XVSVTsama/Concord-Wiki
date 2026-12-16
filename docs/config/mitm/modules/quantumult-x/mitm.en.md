# <span class="concord-new-title">MITM keys</span> <span class="concord-new-badge">✦ New in Concord</span> {#mitm-keys}

Key names are case-insensitive. The bare-line MITM keys are below;
`hostname` also takes effect inside the `[mitm]` section:

| Key | Values | Default |
|---|---|---|
| `hostname` | Comma-separated host list | Empty |
| `skip_validating_cert` | `true` / other | Verify |
| `skip_src_ip` | Comma-separated IP list | Empty |

```text
hostname = *.example.com, api.example.org
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

- `hostname` lists the hosts to decrypt.
- With `skip_validating_cert = true`, only hosts matched by this
  snippet's `hostname` are exempt from verification, and `*` entries
  do not count; any other value keeps verification on.
- Clients from the sources listed in `skip_src_ip` are not
  decrypted.

The keys below sit inside the `[mitm]` section:

| Key | Values | Default |
|---|---|---|
| `hostname-disabled` | Comma-separated host list | Empty |
| `h2` | `true` / other | Off |
| `skip-server-cert-verify` | `true` / other | Verify |
| `client-source-address` | Comma-separated source list | Empty (all) |

- The merged `hostname` does not contain the entries in
  `hostname-disabled`.
- With `h2 = true`, HTTP/2 is offered to clients.
- `skip-server-cert-verify` has the same effect as
  `skip_validating_cert`.
- `client-source-address` decrypts only for clients from these
  sources; a `-` prefix excludes.
