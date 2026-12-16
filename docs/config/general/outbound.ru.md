# Исходящие

## unified-delay

При включённой единой задержке вычисляется RTT, чтобы устранить различия задержки между типами узлов, вызванные рукопожатиями подключений и подобным. По умолчанию `false`.

Допустимые значения: `true/false`

```{.yaml linenums="1"}
unified-delay: true
```

## tcp-concurrent

Включает параллельные TCP-подключения: подключение выполняется ко всем IP-адресам, полученным из разрешения DNS, и используется первое успешное. По умолчанию `false`.

Допустимые значения: `true/false`

```{.yaml linenums="1"}
tcp-concurrent: true
```

## interface-name {#outbound-interface}

Исходящий интерфейс для трафика Concord. По умолчанию пусто.

```{.yaml linenums="1"}
interface-name: en0
```

## routing-mark {#routing-mark}

Задаёт метку трафика по умолчанию для исходящих подключений в Linux. По умолчанию `0`.

```{.yaml linenums="1"}
routing-mark: 6666
```


## global-ua

Настраивает UA, используемый при загрузке внешних ресурсов. По умолчанию `clash.meta/1.10.0`.

```{.yaml linenums="1"}
global-ua: clash.meta/1.10.0
```
