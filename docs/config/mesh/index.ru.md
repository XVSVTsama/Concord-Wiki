---
description: "Mesh в Concord: объявление mesh-сетей, к которым подключается эта машина; сейчас поддерживается Tailscale."
---

# Mesh {#mesh}

`mesh` объявляет mesh-сети, к которым подключается эта машина. После подключения сети её имена, адреса и маршруты перехватывает эта сеть,
и они действуют раньше режима работы и правил маршрутизации.

Сейчас поддерживаются следующие типы mesh-сетей:

## mesh.tailscale

Подключение к tailnet Tailscale или собственному управляющему сервису в качестве узла.

[Tailscale](tailscale.md)

```{.yaml linenums="1"}
mesh:
  tailscale:
    enable: true
    hostname: laptop
    auth-key: tskey-auth-xxxx
    accept-routes: true
    inbound:
      tcp: [8080]
      udp: [41641]
```

Поля и поведение при работе для каждого типа см. на соответствующей странице.
