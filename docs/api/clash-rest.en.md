---
description: "Concord Clash REST API: external-controller, secret and the endpoints."
---

# Clash REST API

## `external-controller` and `secret`

The configuration's `external-controller` (listen address) and `secret` provide the Clash REST and WebSocket API.

Dashboards include metacubexd, zashboard, and yacd.

```{.yaml linenums="1"}
external-controller: 127.0.0.1:9090
secret: "your-secret"
```

Requests are authenticated with `Authorization: Bearer <secret>`; when `secret` is empty, there is no authentication.

WebSocket connections can also put the secret in the `token` query parameter.

CORS is supported; see `external-controller-cors`.

When running standalone (`concord run`), both are read from the configuration.

When embedded in a host, they are set by the host, the values in the configuration are ignored, and this is noted in the load report as `info`.

## `GET /`

`{"hello":"concord"}`.

## `GET /version`

Version, with `meta: true`.

## `GET /traffic`, `GET /memory`, `GET /logs`

Traffic, memory, and log streams.

## `GET /configs`, `PUT /configs`, `PATCH /configs`

Read, replace, and partially modify the configuration.

## `POST /configs/geo`

Update Geo data (MMDB, ASN, GEOSITE); replies after all are done.

## `GET /proxies`, `GET /proxies/:name`, `PUT /proxies/:name`, `DELETE /proxies/:name`, `GET /proxies/:name/delay`

Nodes and proxy groups, selection, and delay testing.

## `GET /group`, `GET /group/:name`, `GET /group/:name/delay`

Proxy group list, a single proxy group, and in-group delay testing.

## `GET /rules`, `PATCH /rules/disable`

Rule list and disabling.

## `GET /connections`, `DELETE /connections`, `DELETE /connections/:id`

Connection list and closing.

## `GET /providers/proxies`, `GET /providers/proxies/:name`, `PUT /providers/proxies/:name`, `GET /providers/proxies/:name/healthcheck`

Proxy provider viewing, update, and health check.

## `GET /providers/proxies/:name/:proxy`, `GET /providers/proxies/:name/:proxy/healthcheck`

Viewing and delay testing of a node within a provider; `:name` can be `default`.

## `GET /providers/rules`, `PUT /providers/rules/:name`

Rule provider list and update.

## `POST /cache/fakeip/flush`, `POST /cache/dns/flush`

Clear the fake-ip and DNS caches.

## `GET /dns/query`

DNS query.

## `PATCH /configs` fields

Can modify live: `mode`, `log-level`, `ipv6`, `allow-lan`, `bind-address`, `lan-allowed-ips`, `lan-disallowed-ips`, `mixed-port`, `tcp-concurrent`, `find-process-mode`.

When running standalone it can also modify `tun`'s `enable`, `device`, and `auto-route` (`tun.stack` is ignored).

Cannot be changed this way: `port`, `socks-port`, `redir-port`, `tproxy-port`, `tuic-server`, `ss-config`, `vmess-config`, `tcptun-config`, `udptun-config`, `skip-auth-prefixes`, `interface-name`, and `sniffing`. If they appear in a request, the whole request is rejected with 400, naming the setting.

Other unknown settings are ignored.

## `PUT /configs` body

The body can carry `path` (only files inside the home directory are accepted) or `payload` (the full configuration text); when both are empty, the configuration from startup is re-read.

When embedded in a host this is rejected, and the host reloads the configuration.

After a new configuration is installed it replaces the working copy `config.yaml`; if that file cannot be written, it is not installed.

## `/restart`, `/upgrade`, `/debug`, `/storage`, `/ui`

The paths above are not served and reply 501.
