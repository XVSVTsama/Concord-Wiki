# Frequently asked questions

## How to read configuration validation warnings

Warnings from `concord -t -c config.yaml` are output as JSON. A `level` of `warning` means the item changes behaviour; `info` means other notices. If the configuration cannot be loaded, it outputs `{"error": "..."}` and exits with status code 1. See [Running and services](run.md).

## A node is not taking effect

Nodes that cannot be built or are unsupported are set aside individually with a structured warning, and the rest of the configuration loads as usual.

## Editing config.yaml in the home directory has no effect

The `config.yaml` in the home directory is a working copy, replaced on every start and reload by the file specified with `-c`.

## Where Geo data comes from

When a Geo file needed by the rules is missing from the home directory, it is downloaded according to the configuration's `geox-url`, which by default points to the releases of `MetaCubeX/meta-rules-dat`. Files placed in the home directory in advance are used as-is.

## macOS says it cannot be opened or is damaged

The binaries are unsigned and the macOS builds are not notarized; files downloaded through a browser carry the quarantine attribute, and Gatekeeper blocks them on first run.

```sh
xattr -d com.apple.quarantine <file>
```

See [Installation](install.md).

## Library missing after enabling mesh.tailscale

`mesh.tailscale` requires the Tailscale library in the same directory as the executable; the archive includes the library, and the standalone executable does not. When building from source, missing Go or a C compiler also makes Concord run without Tailscale; see [Installation](install.md).

## Port binding fails

A port that fails to bind is logged and retried on the next reload, while the other ports keep serving. Ports below 1024 require platform permission, on Linux `CAP_NET_BIND_SERVICE`; TUN requires permission to create a device and modify routes.

## Configuration does not update after reload

SIGHUP reload is available only on macOS and Linux. If the new configuration fails validation, the previous configuration continues to be used and the error is logged.

## The dashboard cannot connect

A dashboard cannot connect when its address or `secret` does not match the configuration's `external-controller` and `secret`. See [Clients and dashboards](clients.md).
