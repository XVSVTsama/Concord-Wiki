# External Controller

## external-controller

The external controller can control the Concord kernel through a RESTful API; see [API](../../api/clash-rest.md) for the interface.

When running standalone (`concord run`), the fields in this section are read from the configuration file. Applications embedding Concord set these values themselves.

API listening address. Default empty (not listening).

```{.yaml linenums="1"}
external-controller: 127.0.0.1:9090
```

### secret

API access secret; requests carry it as `Authorization: Bearer <secret>`. Default empty.

```{.yaml linenums="1"}
secret: ""
```

### external-controller-cors

API CORS header configuration.

`allow-origins` defaults to `['*']`; an empty list is also treated as `*`. `allow-private-network` defaults to `true`.

```{.yaml linenums="1"}
external-controller-cors:
  allow-origins:
    - '*'
  allow-private-network: true
```
