# Predefined Proxy Groups

## GLOBAL

`GLOBAL` is an automatically provided proxy group of type [select](select.md). As long as no group with the same name is defined in the configuration file, it is generated with members in the following order:

1. `DIRECT`, `REJECT`; when Tailscale networking is enabled, `TAILSCALE` is also placed here.
2. All outbound proxies defined in the configuration, in configuration order.
3. All proxy groups defined in the configuration, in configuration order.

In `global` mode, all connections go out through the member currently selected in `GLOBAL`. Dashboards also commonly use the member order of `GLOBAL` to arrange their display of proxy groups.

Once `GLOBAL` is defined in the configuration, that definition is used and the default group is no longer generated.

## Built-in Outbounds

The following names do not need to be defined in `proxies` and can be used directly as proxy group members; see [Built-in Outbounds](../proxies/built-in.md) for their specific behavior:

`DIRECT`, `REJECT`, `REJECT-DROP`, `PASS`, `PASS-RULE`, `COMPATIBLE`, and a set of `REJECT` variants: `REJECT-NO-DROP`, `REJECT-TINYGIF`, `REJECT-IMG`, `REJECT-DICT`, `REJECT-ARRAY`, `REJECT-200`, `REJECT-VIDEO`.

Enabling `mesh.tailscale` adds `TAILSCALE`.
