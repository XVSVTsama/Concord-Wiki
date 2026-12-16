---
description: "Mesh в Concord: объявление mesh-сетей, к которым подключается эта машина; сейчас поддерживается Tailscale."
---

# <span class="concord-new-title">Mesh</span> <span class="concord-new-badge">✦ Архитектура Concord</span> {#mesh}

`mesh` объявляет mesh-сети, к которым подключается эта машина. После подключения
эта сеть берёт на себя свои имена, адреса и маршруты, с приоритетом над режимом
работы и оценкой правил маршрутизации.

Сейчас есть один тип mesh-сети:

| Тип | Описание | Страница |
|---|---|---|
| `mesh.tailscale` | Подключение к tailnet Tailscale или собственному управляющему сервису в качестве узла | [Tailscale](tailscale.md) |

```{.yaml linenums="1"}
mesh:
  tailscale:
    enable: true
    hostname: laptop
    auth-key: tskey-auth-xxxx
    accept-routes: true
```

Поля и поведение каждого типа см. на его странице.
