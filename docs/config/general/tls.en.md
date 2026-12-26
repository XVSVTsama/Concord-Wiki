# TLS

## tls

The list of custom CA certificates in the `tls` section; default empty.

List entries are certificate text in PEM format; these certificates are added to the trust roots used for outbound TLS verification.

The field name can be `custom-certificates`, and the spelling variant `custom-certifactes` is also accepted; when both keys appear, their contents are merged.

```{.yaml linenums="1"}
tls:
  custom-certificates:
    - |
      -----BEGIN CERTIFICATE-----
      ...
      -----END CERTIFICATE-----
```
