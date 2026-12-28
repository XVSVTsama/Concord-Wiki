# TUN

```{.yaml linenums="1"}
tun:
  enable: true
  device: utun0
  mtu: 9000
  auto-route: true
  auto-detect-interface: true
  strict-route: true
  dns-hijack:
    - any:53
  route-address:
    - 0.0.0.0/1
    - 128.0.0.0/1
    - "::/1"
    - "8000::/1"
  route-exclude-address:
    - 192.168.0.0/16
    - fc00::/7
  # congestion-controller: cubic # cubic / reno / bbr, default cubic
  # udp-timeout: 300
  # disable-icmp-forwarding: false
  # include-interface: [eth0]
  # exclude-interface: [eth1]
  # include-mac-address: ["aa:bb:cc:dd:ee:ff"] # desktop Linux + auto-route + auto-redirect only
  # exclude-mac-address: ["11:22:33:44:55:66"] # takes precedence over include-mac-address
  # include-uid: [0]
  # exclude-uid: [1000]
  # exclude-src-port: [53]
  # exclude-dst-port: [53]
  # auto-redirect: false # desktop Linux only; redirects TCP automatically, needs auto-route, default false
  # auto-redirect-input-mark: 8227 # 0x2023, 0 uses the default
  # auto-redirect-output-mark: 8228 # 0x2024, 0 uses the default
  # auto-redirect-iproute2-fallback-rule-index: 32768 # 0 uses the default
  # route-address-set: [cn] # ipcidr rule-provider names, nftables mode only
  # route-exclude-address-set: [private] # excluded ipcidr rule-provider names
  # gso: false # Linux offload is always enabled; false only logs an info note
```

Creating the TUN device and modifying system routes requires the corresponding permissions granted by the platform.
ICMP echo requests entering TUN are forwarded out, but only the received echo replies are returned to the sender.

## enable

Whether to enable TUN; default `false`.

## device

Name of the TUN network interface; the system names it when unspecified. macOS accepts only names of `utun` followed by a number, for example `utun0`. On Windows the adapter's GUID is derived from its name, so Windows keeps one network profile for it across restarts.

## mtu

Maximum transmission unit used by TUN; when unset or set to `0`, it takes `9000`.

## auto-route

Automatically configure global routes so that all system traffic enters the TUN interface; default `true`.
When enabled, system DNS on desktop platforms is also handled through TUN.
Starting and stopping `auto-route` also works on a Linux kernel built or booted without IPv6.

## auto-detect-interface

Automatically detect the interface used for outbound traffic; default `true`.

## strict-route

Enable stricter routing rules while `auto-route` is in effect; default `false`.

*On Linux*: sets unreachable rules for address families for which TUN has no address, preventing traffic from leaking through paths outside the tunnel.

*On Windows*: allows traffic of this process and the TUN interface through the firewall, and blocks port 53 on other interfaces; if TUN has no IPv6 address, IPv6 is also blocked (neighbor discovery messages excepted).

*On macOS*: has no effect.

## dns-hijack

List of DNS targets to hijack; default `[0.0.0.0:53]`.
Matching connections, whether UDP or TCP, are handed to the internal [DNS](../dns/index.md) module.

Each entry is written `address:port`, where `any:53` means port 53 on any address.
Entries can carry a protocol prefix, such as `tcp://any:53`; the prefix does not narrow the matching scope — UDP and TCP to the same address are both hijacked.

* On macOS and Windows, queries to a LAN DNS server are sent directly out the LAN interface without passing through TUN, so `dns-hijack` cannot match them
* Android's Private DNS runs DNS-over-TLS on port 853 and is not captured by a `dns-hijack` that matches only port 53

## route-address

When `auto-route` is enabled, use this CIDR list to specify custom subnets to route instead of the default route.

## route-exclude-address

When `auto-route` is enabled, CIDR ranges in this list do not enter the TUN route.

`inet4-route-address`, `inet6-route-address`, `inet4-route-exclude-address` and `inet6-route-exclude-address` are also accepted; their contents are merged into the corresponding `route-address` / `route-exclude-address` rather than overriding `route-address`.

## auto-redirect

Effective only on desktop Linux, disabled by default (`false`), and requires `auto-route` to be enabled as well. When enabled, TCP connections that would originally be captured by TUN are redirected by the kernel to a listening port of the core and then routed by their original destination address; in the TUN inbound they appear as `Redir` traffic. UDP and ICMP still go through TUN.

Rules are implemented with nftables first, stored in the `inet concord` table: where the kernel supports owned tables (Linux 5.12 and later), the rules are removed automatically when the process exits; older kernels that refuse the owner flag (such as 5.10 and 5.11) fall back to an unowned table and depend on the later cleanup. In nftables mode, OpenWrt's fw4 accepts the device in the `input` and `forward` chains through `/etc/nftables.d/0-concord-auto-redirect.nft`, and the change takes effect after running `fw4 reload`; Docker inserts the allow rules at the head of the `DOCKER-USER` chain and re-inserts them after the chain is rebuilt.

When the system has no nftables, or the environment variable `DISABLE_NFTABLES` is true, `iptables-restore` is used instead to create `concord-*` chains; in that case `iptables` and `iptables-restore` must be located in `/usr/sbin`, `/usr/bin`, `/sbin` or `/bin`. Only the nftables backend supports `route-address-set` and `route-exclude-address-set`. The iptables backend likewise accepts the device's traffic through its `concord-input` and `concord-forward` chains in the filter table. If neither backend is available, or iptables rejects the rules, TUN still starts, only without redirection, and logs a warning without setting any mark.

iptables rules, the fw4 file and Docker allow entries do not disappear automatically when the process exits. They are cleared when TUN stops normally; after a core that was killed, they are removed by the next core that starts a TUN with `auto-route`, with or without `auto-redirect`, or that initializes for the first time running as root; iptables rules and the fw4 file are removed only by a core running as root. Either entry also removes the rules of another core still running in the namespace. Until then the rules stay: with the iptables backend, redirected TCP and hijacked DNS fail until the core runs again.

A network namespace runs one set of `auto-redirect` rules, whichever backend is used, since the rules have fixed names, but a second core there is not detected as a conflict: below Linux 5.12 or with iptables, the later core's TUN replaces the earlier one's rules and either one stopping removes them; with nftables on Linux 5.12 or later, the later core's TUN fails to start while the table of the same name still has its owner.

## auto-redirect-input-mark

Mark for the input direction; default `0x2023` (8227), and `0` uses the default. It is used only when nftables `auto-redirect` also configures `route-address-set` or `route-exclude-address-set`. After defaults are filled in, the input mark and the output mark must not be equal, otherwise the configuration is refused; in this address-set mode, the top-level `routing-mark` must also be `0` or equal to the output mark, and other values are likewise refused.

## auto-redirect-output-mark

Mark for the output direction; default `0x2024` (8228), and `0` uses the default. Connections initiated by the core itself are also given this mark. The remaining constraints are the same as for `auto-redirect-input-mark`.

## auto-redirect-iproute2-fallback-rule-index

Index of the iproute2 fallback rule; default `32768`, and `0` keeps the default value. This index is used only in nftables mark mode.

## route-address-set

This is a list of names of `ipcidr` rule providers, merged in the order written; effective only on desktop Linux, with `auto-redirect` enabled and nftables in use. As soon as either this list or `route-exclude-address-set` is non-empty, the capture scope is determined by nftables instead, and packets entering TUN are marked with a mark; TUN's own policy routing no longer determines the scope. If a name in the list has no corresponding provider, the configuration is refused; a provider whose `behavior` is not `ipcidr` contributes no ranges; updates to provider contents take effect immediately on the running TUN. If an address family has no ranges in `route-address-set`, all traffic of that address family enters redirection.

## route-exclude-address-set

Another list of `ipcidr` rule-provider names; ranges given here are not redirected. The conditions for taking effect and the rules for entering mark mode are the same as for `route-address-set`.

## congestion-controller

Congestion control algorithm of the TCP stack inside TUN; `cubic`, `reno` or `bbr` can be set, default `cubic`.

## udp-timeout

Expiry time of UDP NAT entries, in seconds; default `300`. This sets only the NAT entries in the TUN's own UDP stack; the idle lifetime of outbound UDP flows cannot be configured: a flow whose first datagram is a DTLS record or that the QUIC sniffer identifies stays 30 seconds, and others follow the destination port — 53, 123 and 3478 stay 10 seconds, 443 stays 30 seconds, and any other port stays 5 minutes. When flows share one outbound session, the session keeps the longest timeout of any flow bound to it.

## disable-icmp-forwarding

Disables ICMP forwarding when set to `true`; default `false`.

## gso

On Linux, the core always enables offload whenever the device supports it, regardless of `gso`. Therefore writing `gso: false` only produces an `info` message stating that offload remains enabled; other platforms have no offload.

## include-interface

Route only traffic entering from the given interfaces. Unrestricted by default; this setting is effective only on Linux and requires `auto-route` to be enabled.

## exclude-interface

Keeps traffic from the given interfaces out of the TUN route. No interface is excluded by default; if `include-interface` is non-empty, this field is ignored. Effective only on Linux, and requires `auto-route`.

## include-mac-address

Filters `auto-redirect` redirection rules by source MAC address: only packets from the listed Ethernet source addresses enter redirection. Default empty list, no filtering.

Effective only on desktop Linux with `tun.enable: true`, `auto-route: true` and `auto-redirect: true`; the list is parsed under these conditions, so a value that is not a list of MAC addresses, or an entry that cannot be parsed, fails the load. It applies in the PREROUTING chain, including DNS redirection, and leaves locally generated traffic and policy routes unchanged. `exclude-mac-address` takes precedence over this field.

Entries may be colon- or hyphen-separated hexadecimal pairs (`aa:bb:cc:dd:ee:ff`), dot-separated groups of four hexadecimal digits (`aabb.ccdd.eeff`), or an unbroken hexadecimal string, decoded as 6, 8 or 20 bytes; only 6-byte addresses take part in filtering. Valid 8- and 20-byte addresses are skipped with a warning; if no 6-byte address remains in this field, capture is wider than configured and a further warning is logged. Outside these conditions a non-empty string list is ignored with a warning, and if iptables falls back to a plain TUN, a warning reports that the filter is inactive and capture is wider than configured.

## exclude-mac-address

Excludes `auto-redirect` redirection for the listed Ethernet source addresses: packets from these addresses do not enter redirection. Default empty list, no exclusions; takes precedence over `include-mac-address`.

The same platforms, address forms, PREROUTING scope and warning behavior as `include-mac-address` apply.

## include-uid

Route only traffic of processes with the specified UIDs. Unrestricted by default; supported only on Linux and requires `auto-route` to be enabled.

## exclude-uid

Excludes traffic of processes with the specified UIDs from routing. Unrestricted by default; supported only on Linux and requires `auto-route`.

## exclude-src-port

Source ports in the list are not routed by TUN. Unrestricted by default; effective only on Linux and requires `auto-route` to be enabled.

## exclude-dst-port

Destination ports in the list are not routed by TUN. Unrestricted by default; effective only on Linux and requires `auto-route`.
