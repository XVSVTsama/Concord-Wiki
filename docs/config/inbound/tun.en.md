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
  # include-uid: [0]
  # exclude-uid: [1000]
  # exclude-src-port: [53]
  # exclude-dst-port: [53]
```

TUN needs the permissions the platform requires to create the device and modify routes.
ICMP echo is forwarded; only echo replies come back.

## enable

Enable TUN; default `false`.

## device

TUN interface name; assigned by the system by default. On macOS only `utun` followed by a number can be used, such as `utun0`.

## mtu

Maximum transmission unit; default `9000`.

## auto-route

Automatically set up global routes so all traffic is routed into the TUN interface; default `true`.
When enabled, on desktop platforms TUN also becomes the system DNS resolver.

## auto-detect-interface

Automatically select the egress interface; default `true`. On devices with multiple egress interfaces connected at once, specifying the egress interface manually is recommended.

## strict-route

Apply strict routing rules when `auto-route` is enabled; default `false`.

*On Linux*: makes address families not carried by TUN unreachable, preventing address leaks.

*On Windows*: adds firewall rules to prevent DNS leaks caused by multi-homed DNS resolution. It may cause some applications (such as VirtualBox) to stop working correctly in some cases.

*On macOS*: has no effect.

## dns-hijack

DNS hijack list; default `[0.0.0.0:53]`.
Matching connections (UDP and TCP) are handed to the internal [DNS](../dns/index.md) module.

Each entry is `address:port`; `any:53` means port 53 on any address.
A protocol prefix can be included, such as `tcp://any:53`. The prefix does not change the hijack scope; both UDP and TCP are hijacked.

!!! warning ""
    * On macOS / Windows, DNS requests sent to the LAN cannot be hijacked automatically
    * On Android, DNS requests cannot be hijacked automatically if Private DNS is enabled

## route-address

When `auto-route` is enabled, route custom subnets instead of the default route. A CIDR list; usually no configuration is needed.

## route-exclude-address

When `auto-route` is enabled, exclude custom subnets. A CIDR list.

The legacy spellings `inet4-route-address`, `inet6-route-address`, `inet4-route-exclude-address` and `inet6-route-exclude-address` still work.
Their entries are appended to the corresponding `route-address` / `route-exclude-address` lists.

## congestion-controller

TCP congestion control algorithm inside TUN; one of `cubic/reno/bbr`, default `cubic`.

## udp-timeout

UDP NAT expiry time in seconds; default `300`.

## disable-icmp-forwarding

Disable ICMP forwarding; default `false`.

## include-interface / exclude-interface

`include-interface` restricts which interfaces are routed; `exclude-interface` excludes interfaces from routing.
Neither restricts anything by default, and the two cannot be configured together.
Linux only, and requires `auto-route`.

## include-uid / exclude-uid

`include-uid` routes only the listed users' traffic; `exclude-uid` excludes the listed users.
Neither restricts anything by default.

!!! note ""
    UID rules are supported only on Linux and require `auto-route`.

## exclude-src-port / exclude-dst-port

Exclude traffic from TUN routing by source or destination port.
Lists of port numbers; neither restricts anything by default.
Linux only, and requires `auto-route`.
