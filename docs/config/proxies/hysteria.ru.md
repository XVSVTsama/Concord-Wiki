# Hysteria

Основан на QUIC; UDP включён по умолчанию. TLS включён всегда.

```{.yaml linenums="1"}
proxies:
- name: "hysteria"
  type: hysteria
  server: server.com
  port: 443
  # ports: 1000,2000-3000,4000 # диапазон переключения портов (port hopping); необходимо указать хотя бы это поле или port
  # hop-interval: 30
  auth-str: yourpassword
  # auth: base64-token
  # obfs: obfs_str
  protocol: udp # udp или wechat-video
  # obfs-protocol: wechat-video
  up: "30 Mbps" # без единицы измерения — Mbps
  down: "200 Mbps"
  # up-speed: 30
  # down-speed: 200
  # sni: server.com
  # alpn: [h3]
  # skip-cert-verify: false
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # ech-opts:
  #   enable: true
  # recv-window-conn: 12582912
  # recv-window: 52428800
  # disable-mtu-discovery: false
  # fast-open: true
```

[Общие поля](./index.md)

[Поля TLS](./tls.md)

## port / ports

`port` — целочисленный порт; `ports` — строка диапазона переключения портов (port hopping), например `1000,2000-3000,4000`. Необходимо указать хотя бы одно из двух полей.

Когда указано `ports`, порт переключается внутри диапазона с заданным интервалом. При `protocol: wechat-video` переключения не происходит.

## hop-interval

Интервал переключения портов (port hopping). По умолчанию: `30` секунд.

## auth-str

Строка аутентификации.

## auth

Токен аутентификации в кодировке base64; если указан, имеет приоритет над `auth-str`.

## obfs

Ключ обфускации. При `protocol: udp` включает обфускацию XPlus, при `wechat-video` служит ключом этого протокола.

## protocol

`udp` или `wechat-video`. По умолчанию: `udp`.

## obfs-protocol

Синоним `protocol`; если указан, имеет приоритет над `protocol`.

## up / down

Обязательные поля. Полоса пропускания загрузки/скачивания, например `"30 Mbps"`. Без единицы измерения значение считается в Mbps.

Даже если указаны `up-speed`/`down-speed`, поля `up`/`down` для соответствующего направления всё равно должны быть указаны.

## up-speed / down-speed

Ненулевое значение переопределяет полосу пропускания соответствующего направления `up`/`down`, в Mbps. Если поле не указано или равно `0`, используются `up`/`down`.

## recv-window-conn

Окно приёма для одного потока, в байтах. Значение `0` или отсутствие поля означает значение по умолчанию.

## recv-window

Окно приёма уровня соединения, в байтах. Значение `0` или отсутствие поля означает значение по умолчанию.

## disable-mtu-discovery

Отключает обнаружение MTU пути. По умолчанию отключено.

## fast-open

Включает Fast Open, уменьшая задержку установления соединения. По умолчанию отключено.
