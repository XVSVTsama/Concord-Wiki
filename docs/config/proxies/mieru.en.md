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

[Common Fields](./index.md)

## username

Required; the username used for authentication.

## password

Required; the password used for authentication.

## port-range

Port range, e.g. `2090-2099`; exactly one of `port` and `port-range` must be specified, and they cannot both be filled in or both be left empty.

## transport

Required; specifies the transport protocol used to carry traffic, either `TCP` or `UDP`.

## multiplexing

Multiplexing level; can be `MULTIPLEXING_OFF`, `MULTIPLEXING_DEFAULT`, `MULTIPLEXING_LOW`, `MULTIPLEXING_MIDDLE`, or `MULTIPLEXING_HIGH`, default `MULTIPLEXING_LOW` (`MULTIPLEXING_DEFAULT` is equivalent); `MULTIPLEXING_OFF` disables multiplexing.

## handshake-mode

Handshake mode; can be `HANDSHAKE_DEFAULT`, `HANDSHAKE_STANDARD`, or `HANDSHAKE_NO_WAIT`. Both `HANDSHAKE_DEFAULT` and the default `HANDSHAKE_STANDARD` wait for the handshake to finish, while `HANDSHAKE_NO_WAIT` uses a 0-RTT handshake.

## traffic-pattern

A base64 string used to fine-tune the protocol's network behavior; leave empty to use the default behavior. For the exact format, see the [mieru traffic-pattern documentation](https://github.com/enfein/mieru/blob/main/docs/traffic-pattern.md).
