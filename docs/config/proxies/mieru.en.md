# Mieru

```{.yaml linenums="1"}
proxies:
  - name: mieru
    type: mieru
    server: server
    port: 2999
    # port-range: 2090-2099
    transport: TCP
    username: user
    password: password
    multiplexing: MULTIPLEXING_LOW
    handshake-mode: HANDSHAKE_STANDARD
    traffic-pattern: ""
```

[Common fields](./index.md)

## username / password

Required. Authentication username and password.

## port-range

Port range, e.g. `2090-2099`. Exactly one of `port` and `port-range` is set.

## transport

Required. Transport protocol: `TCP` or `UDP`.

## multiplexing

Multiplexing level: `MULTIPLEXING_OFF`, `MULTIPLEXING_DEFAULT`, `MULTIPLEXING_LOW`, `MULTIPLEXING_MIDDLE`, or `MULTIPLEXING_HIGH`. Default: `MULTIPLEXING_LOW` (`MULTIPLEXING_DEFAULT` is the same). `MULTIPLEXING_OFF` disables multiplexing.

## handshake-mode

Handshake mode: `HANDSHAKE_DEFAULT`, `HANDSHAKE_STANDARD`, or `HANDSHAKE_NO_WAIT`. `HANDSHAKE_DEFAULT` and `HANDSHAKE_STANDARD` (default) wait for the handshake to complete; `HANDSHAKE_NO_WAIT` enables a 0-RTT handshake.

## traffic-pattern

A base64 string used to fine-tune network behavior; an empty string gives the default behavior. See the [official mieru documentation](https://github.com/enfein/mieru/blob/main/docs/traffic-pattern.md) for the format.
