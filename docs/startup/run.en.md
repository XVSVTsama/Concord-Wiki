# Running and services

## Run

```sh
concord run -c config.yaml
```

`run` loads the configuration and opens the listeners declared in it: `mixed-port`, `port`, `socks-port`, `redir-port`, `tproxy-port`, `tun`, `listeners`, `tunnels`, `ss-config`, `vmess-config`.

Logs are written to standard error according to `log-level`.

Ctrl-C or SIGTERM stops it. `-f` is equivalent to `-c`.

### Options

| Option | Description |
|---|---|
| `-c`, `-f`, `--config <file>` | Configuration file to run (default: `config.yaml` in the home directory) |
| `-d`, `--directory <directory>` | Home directory (default: `~/.config/concord`) |
| `--memory-watchdog` | Enable the process memory watchdog |
| `--memory-limit <bytes>` | Enable the watchdog with a fixed memory limit, in bytes |
| `--memory-safety-margin <bytes>` | Safety margin for the watchdog, in bytes |
| `--memory-report-only` | Watchdog reports only, without closing connections |
| `-h`, `--help` | Show options |

### `tun`

TUN requires the permission the platform demands to create a device and modify routes.

## Running as a protocol server

A configuration that declares protocol servers in `listeners` runs as a server with the same command; there is no separate mode and no separate server package. A minimal Shadowsocks and VMess server example:

```yaml
log-level: info
listeners:
  - name: ss-in
    type: shadowsocks
    port: 8388
    cipher: 2022-blake3-aes-128-gcm
    password: <password>
  - name: vmess-in
    type: vmess
    port: 10086
    certificate: certs/server.crt
    private-key: certs/server.key
    users:
      - username: alice
        uuid: <uuid>
rules:
  - MATCH,DIRECT
```

### `listen` and `allow-lan`

`listen` listens on all addresses by default, and `allow-lan` does not narrow the listen range of a named listener.

### `certificate`, `private-key`, `ech-key`

The three accept inline PEM or a path inside the home directory; files are watched and reloaded automatically when they change, and paths that leave the home directory or go through a symbolic link are rejected.

### `IN-NAME`, `IN-USER`, `proxy`, `rule`

In rules, `IN-NAME` matches a connection's listener and `IN-USER` matches its user; a listener's `proxy` or `rule` sends its connections to the specified node or sub-rule.

### Port binding

If binding a port fails, it is logged and retried on the next reload, while the other ports keep serving.

Ports below 1024 require platform permission, on Linux `CAP_NET_BIND_SERVICE`.

For the server types and fields, see [Inbound](../config/inbound/index.md).

## Validate the configuration

Validate only, without running; warnings are output as JSON:

```sh
concord -t -c config.yaml
```

The output looks like `{"warnings": [{"level", "code", "path", "message"}]}`.

A `level` of `warning` means the item changes behaviour; `info` means other notices.

If the configuration cannot be loaded, it outputs `{"error": "..."}` and exits with status code 1.

`--android` validates the way the Android build loads it.

Nodes that cannot be built or are unsupported are set aside individually with a structured warning, and the rest of the configuration loads as usual.

## Reload

On macOS and Linux, SIGHUP re-reads the configuration.

If the new configuration fails validation, the previous configuration continues to be used and the error is logged.

## Home directory

The home directory (`-d`, default `~/.config/concord`) holds:

- `config.yaml`: the working copy of the configuration, replaced on every start and reload by the file specified with `-c`;
- proxy provider and rule provider caches;
- Geo data.

When a Geo file needed by the rules is missing from the home directory, it is downloaded according to the configuration's `geox-url`; files placed there in advance are used as-is.
