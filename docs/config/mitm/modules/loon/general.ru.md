# Псевдонимы и отличия <span class="concord-new-title">[General]</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#general-aliases}

Ключи в `[General]` — как в Surge, с псевдонимами ниже; каждый псевдоним
означает то же, что и ключ, на который он указывает:

| Псевдоним | То же, что |
|---|---|
| `doh-server`, `doh3-server`, `doq-server` | `encrypted-dns-server` |
| `bypass-tun` | `tun-excluded-routes` |
| `include-tun` | `tun-included-routes` |
| `real-ip` | `always-real-ip` |

Отличия от Surge таковы:

- Список без маркера `%INSERT%`/`%APPEND%` находится после
  соответствующего списка конфигурации.
- Когда даны и `dns-server`, и шифрованный DNS, оба находятся в
  `dns.nameserver`.
- `h3://…` — форма сервера DoH по HTTP/3.
