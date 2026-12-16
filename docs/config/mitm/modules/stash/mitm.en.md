# <span class="concord-new-title">mitm</span> <span class="concord-new-badge">✦ New in Concord</span> {#http-mitm}

Each entry is one host to decrypt. With no port, 443 is meant:

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
    - "-ads.example.com"
```

Type: list, each entry one host string, `*` wildcards allowed. Omitted: no hosts join the decryption list.

## <span class="concord-new-title">`*.example.com`</span> {#mitm-host}

```yaml
http:
  mitm:
    - "*.example.com"
```

## <span class="concord-new-title">`*.example.com:*`</span> {#mitm-host-all-ports}

```yaml
http:
  mitm:
    - "*.example.com:*"
```

All ports.

## <span class="concord-new-title">`*.example.com:8443`</span> {#mitm-host-port}

```yaml
http:
  mitm:
    - "*.example.com:8443"
```

Only that port.

## <span class="concord-new-title">`-ads.example.com`</span> {#mitm-host-exclusion}

```yaml
http:
  mitm:
    - "-ads.example.com"
```

A `-` prefix is an exclusion entry; that host is not decrypted.

## <span class="concord-new-title">`hostname`</span> {#mitm-hostname}

```yaml
http:
  mitm:
    - "*.example.com"
```

Entries join the profile's MITM `hostname` list.

## <span class="concord-new-title">Matching HTTPS</span> {#mitm-matched-https}

```yaml
http:
  mitm:
    - "*.example.com"
```

Matching HTTPS is decrypted and handed to the HTTP engine. The rewrites, `mock` and `script` below act on its requests and responses.

## <span class="concord-new-title">Plain HTTP</span> {#mitm-plain-http}

```yaml
http:
  force-http-engine:
    - "plain.example.net"
```

Plain HTTP does not depend on this list.
