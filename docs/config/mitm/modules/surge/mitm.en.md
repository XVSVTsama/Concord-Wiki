# HTTPS decryption {#mitm}

`[MITM]` specifies which hosts need HTTPS decryption; only hosts within scope are inspected in plaintext by URL, header and body rewrites as well as HTTP scripts. Before enabling it, make the client trust the CA certificate issued by Surge.

```text
[MITM]
hostname = -*.apple.com, -*.icloud.com, *
h2 = true
skip-server-cert-verify = true
```

## `hostname` {#hostname}

`hostname` lists the host scope that needs decryption; without a port, 443 is assumed. It supports `*` and `?` wildcards and exclusion entries starting with `-`; entries match in the order they appear; a broader rule placed before an exclusion matches first. A non-default port is written as `example.com:8443`, and `:0` means covering all ports. The module merges with the configuration `mitm.hostname` as follows: the configuration's own entries take priority and come first, then all lines carrying `%INSERT%` across modules (in module order and line order), and finally the remaining entries are appended; unmarked and `%APPEND%` entries both belong to this last batch.

```text
hostname = -*.apple.com, -*.icloud.com, *
hostname = api.example.com:8443
```

## `hostname-disabled` {#hostname-disabled}

In the merged `hostname` list, entries are deleted when their text matches exactly, comparing the `-` marker and port together; use this key when temporarily disabling a host.

## `skip-server-cert-verify` {#skip-server-cert-verify}

After setting it to `true`, hosts in this module's `hostname` that are not excluded and are not a bare `*` are written to `mitm.skip-server-cert-verify-hostname`, and certificate verification is skipped only when connecting to these upstreams; the configuration's own `mitm.skip-server-cert-verify` is not modified. If a bare `*` appears in `hostname`, a `SkipVerifyAll` warning is recorded; `*` itself does not mean skipping verification, and the remaining entries listing concrete hosts are still written as described above; this switch will not become skipping all servers. Whether upstream verification is skipped or not, the client still receives a certificate issued by the host CA.

## `h2` {#h2}

When set to `true`, decrypted connections use HTTP/2.

## `client-source-address` {#client-source-address}

MITM is enabled only when the client's source address falls within the listed ranges. Entries may be a single IP or a CIDR range, and a `-` prefix can exclude specific sources. When this key is omitted entirely, decryption is enabled for all clients.

```text
client-source-address = -192.168.1.2, 0.0.0.0/0
```

A module cannot provide its own CA certificate through `ca-p12`, `ca-passphrase` or `ca-keystore-name`; these keys are ignored and marked in the module view as host-managed certificate configuration. Applications with certificate pinning enabled may also not trust the MITM certificate.