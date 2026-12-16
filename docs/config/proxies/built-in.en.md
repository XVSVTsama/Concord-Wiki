# Built-in Outbounds

The following names do not need to be defined in `proxies` and can be used directly in rules and proxy groups. `direct` and `reject` can also be written in `proxies`; see [Common Fields](./index.md#节点类型).

## DIRECT

Direct connection; data goes out directly.

## REJECT

Reject; blocks data from going out.

## REJECT-DROP

Reject. Unlike `REJECT`, this policy silently drops the request.

The following seven REJECT variants come from Surge and Loon policy names. On ordinary connections they reject just like `REJECT`; HTTP requests intercepted by MITM are answered according to the name. `REJECT-IMG` is Loon's name for `REJECT-TINYGIF`, and `REJECT-VIDEO` is Loon's name for `REJECT-200`.

## <span class="concord-new-field">REJECT-NO-DROP</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#reject-no-drop}

Reject; behaves the same as `REJECT`.

## <span class="concord-new-field">REJECT-TINYGIF / REJECT-IMG</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#reject-tinygif-reject-img}

Reject; MITM HTTP requests return a tiny GIF image.

## <span class="concord-new-field">REJECT-DICT</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#reject-dict}

Reject; MITM HTTP requests return an empty JSON object `{}`.

## <span class="concord-new-field">REJECT-ARRAY</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#reject-array}

Reject; MITM HTTP requests return an empty JSON array `[]`.

## <span class="concord-new-field">REJECT-200 / REJECT-VIDEO</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#reject-200-reject-video}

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

Appears after `mesh.tailscale` is enabled; traffic goes out through the joined tailnet. For configuration, see [mesh](../mesh/tailscale.md). When not enabled, this name does not exist.
