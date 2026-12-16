# Built-in Outbounds

The following names do not need to be defined in `proxies` and can be used directly in rules and proxy groups. `direct` and `reject` can also be written in `proxies`; see [Common Fields](./index.md#节点类型).

## DIRECT

Direct connection; data goes out directly.

## REJECT

Reject; blocks data from going out.

## REJECT-DROP

Reject. Unlike `REJECT`, this policy silently drops the request.

## REJECT-NO-DROP

Reject; behaves the same as `REJECT`.

## REJECT-TINYGIF / REJECT-IMG

Reject; MITM HTTP requests return a tiny GIF image.

## REJECT-DICT

Reject; MITM HTTP requests return an empty JSON object `{}`.

## REJECT-ARRAY

Reject; MITM HTTP requests return an empty JSON array `[]`.

## REJECT-200 / REJECT-VIDEO

Reject; MITM HTTP requests return an empty response with status code 200.

## PASS

Bypass. When `PASS` is matched, it is treated as a matched outbound and the currently matched rule branch is skipped, and matching continues with the subsequent rules.

If `PASS` is matched within a `SUB-RULE`, matching leaves the current sub-rule and returns to the main rules to continue; it does not continue matching the subsequent rules within the same `sub-rules`.

## PASS-RULE

Bypass. Similar to `PASS`, with the difference that when `PASS-RULE` is matched within a `SUB-RULE`, matching does not leave the sub-rule; only the currently matched rule branch is skipped, and matching continues forward within `sub-rules`. When matched in the main rules, it is treated as `REJECT`.

## COMPATIBLE

Compatible; appears when a proxy group cannot select any node, equivalent to `DIRECT`.

## GLOBAL

The global proxy group, containing all outbounds and proxy groups, used by the `global` mode.

## <span class="concord-new-field">TAILSCALE</span> <span class="concord-new-badge">✦ Concord Architecture</span> {#tailscale}

Appears after `mesh.tailscale` is enabled; traffic goes out through the joined tailnet. For configuration, see [mesh](../mesh.md). When not enabled, this name does not exist.
