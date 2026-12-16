# Predefined Proxy Groups

## GLOBAL

`GLOBAL` is a predefined [select](select.md) proxy group. When no group with the same name is defined in the configuration, it is generated automatically, with members in this order:

1. `DIRECT`, `REJECT`. When Tailscale networking is enabled, also `TAILSCALE`.
2. All outbound proxies in the configuration, in configuration order.
3. All proxy groups in the configuration, in configuration order.

In `global` mode, all connections go out through the member selected in `GLOBAL`. Dashboards also commonly use the order of proxy groups within `GLOBAL` to sort their display.

`GLOBAL` can also be defined manually in the configuration file, in which case the manual definition takes precedence. It is recommended to list all proxy groups in the current configuration (except `GLOBAL` itself) so that dashboard sorting has no missing entries.

## Built-in Outbounds

The following names need no definition and can be written directly in a proxy group's `proxies`; see [Built-in Outbounds](../proxies/built-in.md) for their meanings:

`DIRECT`, `REJECT`, `REJECT-DROP`, `PASS`, `PASS-RULE`, `COMPATIBLE`, and the REJECT variants `REJECT-NO-DROP`, `REJECT-TINYGIF`, `REJECT-IMG`, `REJECT-DICT`, `REJECT-ARRAY`, `REJECT-200`, `REJECT-VIDEO`.

When `mesh.tailscale` is enabled, there is also `TAILSCALE`. When it is not enabled, that name does not exist.
