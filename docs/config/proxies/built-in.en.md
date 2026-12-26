# Built-in Outbounds

Rules and proxy groups can directly reference the following built-in names without declaring them under `proxies` first. `direct` or `reject` nodes can also be defined explicitly under `proxies`; see [Common Fields](./index.md#节点类型) for the syntax.

## DIRECT

Traffic bypasses any proxy and is sent directly by the local host.

## REJECT

Terminates the connection and sends no more data to the target.

## REJECT-DROP

Also rejects the connection, but silently drops it and gives the initiator no response at all.

For a regular TCP connection, the request stays open without a response for 60 seconds and is then closed; under MITM per-request routing it is dropped immediately with no reply.

## REJECT-NO-DROP {#reject-no-drop}

Has the same effect as `REJECT` and rejects the traffic.

## REJECT-TINYGIF {#reject-tinygif-reject-img}

Rejects the request; HTTP requests intercepted under MITM receive a tiny GIF image.

## REJECT-IMG

`REJECT-IMG` is equivalent to `REJECT-TINYGIF` and is the name used in Loon configuration. It likewise rejects requests and returns a tiny GIF image for HTTP requests under MITM.

## REJECT-DICT {#reject-dict}

Rejects the request; HTTP requests under MITM receive an empty JSON object `{}`.

## REJECT-ARRAY {#reject-array}

Rejects the request; HTTP requests under MITM receive an empty JSON array `[]`.

## REJECT-200 {#reject-200-reject-video}

Rejects the request; HTTP requests under MITM receive an empty response with status code 200.

## REJECT-VIDEO

`REJECT-VIDEO` is the Loon name for `REJECT-200`, and the two are equivalent; under MITM it returns an empty 200 response to reject HTTP requests.

## PASS

Bypasses matching. Once `PASS` is hit, it is treated as a resolved outbound selection; the current rule branch is skipped immediately, and subsequent rules continue to be matched.

When a `SUB-RULE` hits `PASS`, it not only ends the current sub-rule but also returns to the main rules to continue matching; rules that come later in the same `sub-rules` are no longer evaluated.

## PASS-RULE

Also used to bypass. The difference from `PASS` is its behavior in sub-rules: within a `SUB-RULE`, hitting `PASS-RULE` only skips the currently matched rule branch without exiting the sub-rule, and subsequent `sub-rules` still continue to be matched. If hit in the main rules, it is equivalent to `REJECT`.

## COMPATIBLE

A compatibility fallback used when a proxy group cannot select any node; its effect is the same as `DIRECT`.

## GLOBAL

A global proxy group maintained by the core that gathers all outbounds and proxy groups, for selection in `global` mode.

## TAILSCALE {#tailscale}

Available only after `mesh.tailscale` is enabled; traffic is sent from the joined tailnet. See [mesh](../mesh/tailscale.md) for configuration.
