# NTP

```{.yaml linenums="1"}
ntp:
  enable: true
  write-to-system: false
  server: time.apple.com
  port: 123
  interval: 30
  # dialer-proxy: DIRECT
```

## enable

Whether to enable the NTP service. Default `false`.

Allowed values: `true/false`

When enabled, the NTP server is queried periodically to correct the kernel's internal clock. It does not run if `server` is empty or `interval` is `0`.

## write-to-system

Whether to synchronize to the system time. Default `false`.

Allowed values: `true/false`

Requires running as root or in administrator mode. Ignored on Android.

## server

NTP server address. Default `time.apple.com`.

## port

NTP server port. Default `123`.

## interval

Synchronization interval in minutes. Default `30`.

## dialer-proxy

The proxy or proxy group through which NTP queries are sent. Default empty. Give a proxy or proxy group name.

!!! note
    If left empty, NTP connects to the target directly, bypassing outbounds and routing rules. Setting `dialer-proxy` forces a specific outbound.
