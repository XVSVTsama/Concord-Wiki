# Redirect

`redir` is a transparent proxy inbound that handles TCP only and does not proxy UDP.
It can be used on Linux, Android and macOS (Windows has no `redir`); the original destination address of a connection is obtained by querying the system, and on macOS IPv6 connections have their original destination read too.

```{.yaml linenums="1"}
listeners:
  - name: redir-in
    type: redir
    port: 7893
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
```

## [Common Fields](./index.md)
