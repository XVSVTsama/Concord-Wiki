# dialer-proxy

```{.yaml linenums="1"}
proxies:
- name: "ss1"
  dialer-proxy: dialer
  # ... 其余节点字段

- name: "ss2"
  # ... 其余节点字段

proxy-groups:
- name: dialer
  type: select
  proxies:
  - ss2

rules:
  - MATCH,ss1
```

`dialer-proxy` задаёт, через какой исходящий узел прокси устанавливается нижнее соединение узла; значением служит `name` некоторой [группы прокси](../proxy-groups/index.md) или [исходящего прокси](../proxies/index.md). Для узлов коллекции прокси `dialer-proxy` задаётся единообразно через `override.dialer-proxy`, см. [Коллекции прокси](../proxy-providers/index.md).

В примере реальное соединение `ss1` сначала проходит через `ss2`.

При обращении через ss1 цепочка выстраивается так: ядро сначала формирует инкапсуляцию для цели ss1, затем передаёт её обёртке ss2, которая доставляет данные через ss2 на сервер ss2; тот передаёт их серверу ss1, и в итоге трафик достигает цели.

## Многоступенчатая цепочка

В многоступенчатой цепочке последующие узлы через `dialer-proxy` указывают на исходящее предыдущего перехода.

### Несколько select в цепочке

Если цепочка проходит через несколько групп `select`, узлы следующего перехода через `override` коллекции `proxy-provider` единообразно получают `dialer-proxy`, указывающий на группу прокси предыдущего перехода:

```{.yaml linenums="1"}
proxies:
  - { name: "proxy1", type: "socks5", server: server, port: 1080 }
  - { name: "proxy2", type: "socks5", server: server, port: 1080 }
proxy-groups:
  - { name: "select1", type: select, proxies: ["proxy1", "proxy2"] }
  - { name: "select2", type: select, use: ["provider1"] }
proxy-providers:
  provider1:
    type: inline
    override:
      dialer-proxy: select1
    payload:
      - { name: "proxy3", type: "socks5", server: server, port: 1080 }
      - { name: "proxy4", type: "socks5", server: server, port: 1080 }
rules:
  - MATCH,select2
```

`hysteria2` при включённом `realm-opts` не может одновременно использовать `dialer-proxy`.
