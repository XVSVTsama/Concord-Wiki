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

Switch for the NTP service; default `false`.

Once enabled, it queries the NTP server periodically and corrects the kernel's internal clock accordingly; the task does not run when `server` is empty or `interval` is `0`.

## write-to-system

Whether to write the correction result to the system time; default `false`.

Requires root or administrator privileges; on Android this option is ignored and a warning is logged.

## server

NTP server address; default `time.apple.com`.

## port

NTP server port; default `123`.

## interval

Synchronization interval, in minutes; default `30`.

## dialer-proxy

Name of the proxy or proxy group used to send NTP queries; default empty.

!!! note
    When left empty, NTP connects directly to the target without outbound selection or routing rules; setting `dialer-proxy` forces queries through the specified outbound.
