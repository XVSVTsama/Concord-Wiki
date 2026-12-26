---
description: "Common fields for Concord proxy groups: members and health-check options for the select, url-test, fallback, load-balance, and smart routing group types."
---

# Common Fields

A proxy group combines several nodes, other proxy groups, or proxy providers into one outbound, and picks the member actually used according to its policy. There are five types:

* [select](select.md): the outbound is determined entirely by manual selection.
* [url-test](url-test.md): picks the currently fastest member based on latency probe results.
* [fallback](fallback.md): uses the first member that passes the probe, in configured order.
* [load-balance](load-balance.md): distributes connections among members.
* [smart](smart.md): scores members by probe latency and recent connection quality to select a route.

A [predefined proxy group](built-in.md), `GLOBAL`, is also generated automatically.

```{.yaml linenums="1"}
proxy-groups:
- name: "proxy"
  type: select
  proxies:
  - DIRECT
  - ss
  use:
  - provider1
  use-position:
    provider1: 1

  url: 'https://www.gstatic.com/generate_204'
  interval: 300
  lazy: true
  empty-fallback: COMPATIBLE
  timeout: 5000
  max-failed-times: 5

  disable-udp: true
  include-all: false
  include-all-proxies: false
  include-all-providers: false
  filter: "(?i)港|hk|hongkong|hong kong"
  exclude-filter: "美|日"
  exclude-type: "Shadowsocks|Http"
  expected-status: 204
  hidden: true
  icon: xxx
```

Fields specific to each type are described on the corresponding page: `select` uses `default-selected`, `url-test` uses `tolerance`, `load-balance` uses `strategy` and `hash-key`, and `smart` uses `tolerance` and `policy-priority`.

## name

Required. The name used by the proxy group in rules, in other proxy groups' member lists, and in dashboards. It must not duplicate an existing node, another proxy group, or a built-in outbound; reserved names such as `DIRECT` and `REJECT` are also unavailable. The only exception is `GLOBAL`, whose definition is described in [Predefined Proxy Groups](built-in.md).

## type

Required. Determines the routing method and can be `select`, `url-test`, `fallback`, `load-balance`, or `smart`. The old `relay` group has been removed; chained outbounds use `dialer-proxy`.

## proxies

The member name list. It can contain [outbound proxies](../proxies/index.md), [built-in outbounds](../proxies/built-in.md) (such as `DIRECT` and `REJECT`), or other proxy groups.

Proxy groups must not reference each other in a cycle.

## use

Lists the names of [proxy providers](../proxy-providers/index.md). Nodes from these providers appear in the group and are added in the order within each provider. Only provider names may be written here; node or group names cannot.

At least one of `proxies` and `use` must provide members; members introduced automatically by the `include-all` family of options count as well.

## use-position

Specifies where members of a provider are inserted into the `proxies` list. The key is the provider name and the value is the index.

`0` places them before the first member of `proxies`; an index greater than or equal to the length of `proxies` places them at the end; negative values are treated as `0`. Providers not listed here come after all members of `proxies`. This setting only takes effect when `proxies` is non-empty.

## url

The latency test URL. Members of the group and provider members introduced via `use` are all health-checked against this URL.

When not configured, the URL of the first provider with a health-check URL in `use` order is used; if none has one, the default URL `https://www.gstatic.com/generate_204` is used.

## interval

The interval for periodic health checks, in seconds. The default is `0`, meaning no periodic testing.

Exception: for types other than `select`, whenever the group has `proxies` members (including nodes selected via `include-all-proxies`), `interval` of `0` or omitted is set to `300`. A `select` group also tests its members at that interval if a positive integer is explicitly given.

## lazy

The default is `true`, enabling lazy testing. When enabled, the first test at startup still runs; afterward, only groups that have been used recently within the `interval` period continue periodic testing, while long-idle groups skip tests. Set to `false` to always test periodically.

## empty-fallback

The fallback outbound used when the group has no members. The default is `COMPATIBLE`. It cannot point to a proxy group or `GLOBAL`; only a node or built-in outbound name is allowed. If the group becomes empty because all members are unsupported (or the group is marked refused) and this field is not written explicitly, connections are rejected directly; the fallback outbound is actually enabled only when it is configured explicitly.

## timeout

The latency test timeout in milliseconds. When `0` or omitted, the host's latency test timeout is used; if the host does not provide one, it is `5000` milliseconds.

## max-failed-times

The number of consecutive failures allowed before a forced re-test is triggered. `0` or omitted means `5`. Within the health-check timeout window, when connections forwarded through this group fail consecutively this many times, or are explicitly rejected, the group immediately starts a forced health check round.

## disable-udp

Whether UDP forwarding through this group is disabled. The default is `false`. For a `load-balance` group this field decides whether the whole group is treated as supporting UDP; for other types, UDP availability also depends on the actual members.

## include-all

When enabled, automatically includes all [outbound proxies](../proxies/index.md) and all [proxy providers](../proxy-providers/index.md). The default is `false`. Outbound proxies and proxy providers are each sorted by name before being added.

Equivalent to enabling both `include-all-proxies` and `include-all-providers`.

## include-all-proxies

Automatically includes all [outbound proxies](../proxies/index.md). The default is `false`, and members are sorted by name.

## include-all-providers

Automatically includes all [proxy providers](../proxy-providers/index.md). The default is `false`, sorted by provider name. When enabled, an explicit `use` list is replaced by the sorted result of all providers.

## filter

Filters members by name; the value can be a keyword or a regular expression. It applies to provider nodes introduced via `use` and to nodes brought in by `include-all-proxies`; members written explicitly in `proxies` are not removed by it.

Regular expressions in `filter` and `exclude-filter` match with Rust `regex` semantics; `.NET`-only syntax (such as the `(?n)` option or a `\cA` control-character escape) is not supported, and such a pattern fails profile loading.

Multiple regular expressions can be separated with `` ` ``. For each provider, matching results are ordered by segment order, and the same name is kept only once. If `filter` consists of multiple segments and more than one source section participates in the concatenation (explicit `proxies` counts as one section, and each `use` provider also counts as one), all members are reordered once more by segment order: explicit `proxies` also take part in the reordering, and members matching no segment are placed at the end.

## exclude-filter

Excludes members by name; multiple regular expressions can be separated with `` ` ``. It applies to all members of the group, and a member is removed when it matches any segment.

## exclude-type

Excludes members by type; multiple types are separated with `|`, and it likewise applies to all members.

The comparison uses the type display name, case-insensitively: nodes such as `Shadowsocks`, `Vmess`, `Http`, and `Socks5`; proxy groups are `Selector`, `URLTest`, `Fallback`, `LoadBalance`, and `Smart`.

## expected-status

The HTTP response status codes accepted by health checks. A member is considered available only when the response status falls within the allowed range; the default value is `*`, meaning status codes are unrestricted. Multiple status codes or ranges can be joined with `/`, with a range written as `start-end`.

For example, to accept only 200 and 302:

```{.yaml linenums="1"}
expected-status: 200/302
```

Or express 400 through 503 with a range:

```{.yaml linenums="1"}
expected-status: 400-503
```

Multiple status codes and ranges can also be combined:

```{.yaml linenums="1"}
expected-status: 200/302/400-503
```

## hidden

The default is `false`. When set to `true`, API responses mark the proxy group's `hidden` state, and dashboards can use it to hide the group from display.

## icon

Attaches an `icon` field to the group in API responses; the string content is used by clients to display the group icon.
