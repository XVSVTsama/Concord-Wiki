# Proxy Ports

The five top-level port fields all default to `0`; setting a field to `0` does not start the corresponding inbound.

```{.yaml linenums="1"}
port: 7890 # HTTP proxy port; HTTPS via CONNECT tunnel
socks-port: 7891 # SOCKS4/4a/5 proxy port
mixed-port: 7892 # mixed port: HTTP forwarding, HTTPS CONNECT tunnel and SOCKS5
redir-port: 7893 # Redirect transparent proxy port; TCP as Redirect, UDP on the same port as TProxy
tproxy-port: 7894 # TProxy transparent proxy port, proxies TCP and UDP
```

!!! note
    The Redirect inbound supports Linux, Android and macOS; the TProxy inbound supports Linux and Android.

The top-level `redir-port` also handles UDP on the same port as TProxy, and this traffic has the inbound name `DEFAULT-TPROXY`; the `redir` type declared in `listeners` handles TCP only.

## Listen Address and Access Control

## allow-lan

`allow-lan` defaults to `false`; in that case the top-level ports bind only to `127.0.0.1`.
When set to `true`, the listen address is instead specified by `bind-address`.

`bind-address` defaults to `"*"` (all addresses); a specific IP or `localhost` can also be written.

```{.yaml linenums="1"}
allow-lan: true
bind-address: "*"
lan-allowed-ips:
  - 0.0.0.0/0
  - ::/0
lan-disallowed-ips: []
```

`lan-allowed-ips` defaults to containing `0.0.0.0/0` and `::/0`; `lan-disallowed-ips` defaults to empty.
Both lists are CIDR lists. Their rules apply to the top-level `port`, `socks-port` and `mixed-port`, and to HTTP, SOCKS and Mixed Listeners that do not specify `users`; whether `allow-lan` is set does not affect them.
A Listener that writes its own `users` list (including `users: []`) is no longer subject to either list, and `skip-auth-prefixes` likewise applies only to entry points without their own `users`.

`allow-lan` affects only the top-level ports; where [Listeners](./listeners/index.md) bind is determined by each one's `listen`.

## authentication {#authentication}

`authentication` is the global account table shared by the top-level ports; entries are written `username:password`, and by default it is an empty list, meaning no authentication.
`skip-auth-prefixes` lists source CIDR ranges that are exempt from authentication.

```{.yaml linenums="1"}
authentication:
  - user1:password1
  - user2:password2
skip-auth-prefixes:
  - 127.0.0.1/8
```

HTTP, SOCKS and Mixed Listeners follow the global authentication here when `users` is not written.
Once written as a list, authentication follows that Listener entirely, where `users: []` means no verification; such a Listener is also not restricted by the LAN lists or `skip-auth-prefixes`.

See [General Configuration](../general.md) for the other global settings.
