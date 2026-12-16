# Redirect

Redirect transparent proxy inbound; proxies TCP traffic only.
Works on Linux, Android and macOS. The system firewall must redirect traffic to this port; the original destination address is obtained by querying the system.

```{.yaml linenums="1"}
listeners:
  - name: redir-in
    type: redir
    port: 7893
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
```

## [Common Fields](./index.md)
