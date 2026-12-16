---
description: "Common fields for Concord proxy groups: members and health-check options for the select, url-test, fallback, load-balance and smart group types."
---

# Common Fields

A proxy group organizes multiple nodes or other proxy groups into a single outbound and selects a member by type. There are five types:

* [select](select.md): manually select a member.
* [url-test](url-test.md): select the member with the lowest latency.
* [fallback](fallback.md): select the first available member in order.
* [load-balance](load-balance.md): distribute connections among members.
* [smart](smart.md): select a member based on latency tests and recent connection performance.

There is also the [predefined proxy group](built-in.md) `GLOBAL`.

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

Each type also has its own fields, described on the type's page: `default-selected` for `select`, `tolerance` for `url-test`, `strategy` and `hash-key` for `load-balance`, and `tolerance` and `policy-priority` for `smart`.

## name

Required. The name of the proxy group. It must not duplicate an existing node or another proxy group, and must not be a built-in name such as `DIRECT` or `REJECT`. `GLOBAL` is the exception; see [Predefined Proxy Groups](built-in.md).

## type

Required. The type of the proxy group: `select` / `url-test` / `fallback` / `load-balance` / `smart`.

## proxies

The member list. It can reference [outbound proxies](../proxies/index.md), [built-in outbounds](../proxies/built-in.md) (such as `DIRECT` and `REJECT`), or other proxy groups.

Proxy groups must not reference each other in a cycle.

## use

A list of [proxy provider](../proxy-providers/index.md) names to include; the provider's nodes become members in their order within the provider. Only provider names may be listed.

At least one of `proxies` and `use` must be given; members brought in by the `include-all` family also count.

## use-position

Specifies where provider members are inserted into the `proxies` list. The key is a provider name and the value is the insertion index.

`0` places them before the first member of `proxies`. A value greater than or equal to the length of `proxies` places them at the end, and negative values are treated as `0`. Providers not listed come after `proxies`. This only takes effect when `proxies` is non-empty.

## url

The health check test URL. Members of the group are tested against this URL for latency and availability, including provider members brought in via `use`.

When omitted, the health check URL of an included provider is used first, then the default `https://www.gstatic.com/generate_204`.

## interval

The health check interval in seconds. The default is `0`, meaning no periodic testing.

For types other than `select`, if the group has `proxies` members (including those brought in by `include-all-proxies`) and `interval` is `0` or omitted, the interval is `300`. For `select`, when set, the `proxies` members are tested at this interval.

## lazy

Lazy mode, `true` by default: no testing is performed while this proxy group is not in use.

## empty-fallback

The fallback outbound used when the group has no members. The default is `COMPATIBLE`. Only a node or built-in outbound name may be given, not a proxy group and not `GLOBAL`.

## timeout

The health check timeout in milliseconds. `0` or omitted means `5000`.

## max-failed-times

The maximum number of failures. `0` or omitted means `5`.

When connections in the group fail consecutively this many times within the test timeout window, or are explicitly rejected, a forced health check is triggered.

## disable-udp

Disables UDP for this proxy group. The default is `false`. For a `load-balance` group this decides UDP availability for the whole group. For other types it also depends on whether the member itself supports UDP.

## include-all

Includes all [outbound proxies](../proxies/index.md) and all [proxy providers](../proxy-providers/index.md). The default is `false`. Outbound proxies and proxy providers are each sorted by name.

Equivalent to enabling both `include-all-proxies` and `include-all-providers`.

## include-all-proxies

Includes all [outbound proxies](../proxies/index.md). The default is `false`, and the order is sorted by name.

## include-all-providers

Includes all [proxy providers](../proxy-providers/index.md). The default is `false`, and the order is sorted by name. When enabled, the contents of `use` are replaced by all providers.

## filter

Selects members whose names match a keyword or regular expression, applying to provider members brought in by `use` and nodes brought in by `include-all-proxies`; explicit `proxies` are not filtered out.

Multiple regular expressions can be separated with `` ` ``; brought-in members are grouped in segment order, and each member appears only once. Exception: with a multi-segment `filter` and members from multiple source sections (explicit `proxies` plus `use`, or several `use` entries), all members are then reordered by segment, explicit `proxies` included, with members matching no segment placed last.

## exclude-filter

Excludes members whose names match a keyword or regular expression; multiple regular expressions can be separated with `` ` ``. It applies to all members.

## exclude-type

Excludes members by type. separate multiple types with `|`. It applies to all members.

The comparison uses the member's type display name, case-insensitively, such as `Shadowsocks`, `Vmess`, `Http`, and `Socks5`. Proxy groups are `Selector`, `URLTest`, `Fallback`, `LoadBalance`, and `Smart`.

## expected-status

The HTTP response status code expected during health checks. A member is considered available only when the response status code matches the expectation. The default is `*`, meaning no requirement on the response status.

Match status codes 200 and 302

```{.yaml linenums="1"}
expected-status: 200/302
```

Match status codes 400 through 503

```{.yaml linenums="1"}
expected-status: 400-503
```

Match status codes 200 and 302, plus 400 through 503

```{.yaml linenums="1"}
expected-status: 200/302/400-503
```

## hidden

Marks the `hidden` state in API responses to hide this proxy group from display. The default is `false`.

## icon

Attaches an `icon` string in API responses, shown at this proxy group.
