# Proxy Ports

Top-level port fields all default to `0`, meaning the corresponding inbound is not opened; filling in a port number opens it.

```{.yaml linenums="1"}
port: 7890 # HTTP(S) proxy port
socks-port: 7891 # SOCKS4/4a/5 proxy port
mixed-port: 7892 # mixed port, supports both HTTP(S) and SOCKS5
redir-port: 7893 # Redirect transparent proxy port, TCP only
tproxy-port: 7894 # TProxy transparent proxy port, proxies TCP and UDP
```

!!! note
    Redirect works on Linux, Android and macOS; TProxy works on Linux and Android. A transparent proxy needs system firewall or routing rules to direct traffic into the corresponding port.

## Listen Address and Access Control

## allow-lan

`allow-lan` defaults to `false`; the ports listen only on `127.0.0.1`.
When set to `true`, they listen according to `bind-address`.

`bind-address` defaults to `"*"` (all addresses); a specific IP or `localhost` can also be given.

```{.yaml linenums="1"}
allow-lan: true
bind-address: "*"
lan-allowed-ips:
  - 0.0.0.0/0
  -::/0
lan-disallowed-ips: []
```

`lan-allowed-ips` defaults to `0.0.0.0/0` and `::/0`; `lan-disallowed-ips` defaults to empty.
Both are CIDR lists. With `allow-lan: true`, they restrict which source addresses may connect.

`allow-lan` applies only to the top-level ports; the listen address of [Listeners](./listeners/index.md) is determined by each one's `listen`.

## authentication {#authentication}

`authentication` is the global user authentication for the top-level ports: a list of `username:password`, empty by default (no authentication).
`skip-auth-prefixes` is a list of source CIDRs exempt from authentication.

```{.yaml linenums="1"}
authentication:
  - user1:password1
  - user2:password2
skip-auth-prefixes:
  - 127.0.0.1/8
```

HTTP, SOCKS and Mixed Listeners follow the global authentication when `users` is omitted.
When set, that Listener's list takes precedence; `users: []` means no authentication.

See [General Configuration](../general.md) for more.
