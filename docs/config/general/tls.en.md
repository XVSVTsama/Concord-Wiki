# TLS

## tls

The list of custom CA certificates in the `tls` section. Default empty.

Certificates are merged into the trust roots for outbound TLS verification. Each entry is PEM certificate text.

Both the field name `custom-certificates` and the spelling variant `custom-certifactes` can be used. If both appear, they are merged.

```{.yaml linenums="1"}
tls:
  custom-certificates:
    - |
      -----BEGIN CERTIFICATE-----
      ...
      -----END CERTIFICATE-----
```
