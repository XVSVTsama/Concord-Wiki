# <span class="concord-new-title">IP Rewrite</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#ip-rewrite-page}

## <span class="concord-new-title">`[IP Rewrite]`</span> {#ip-rewrite}

```text
[IP Rewrite]
10.0.0.0/8 = reject
192.168.1.10 = drop
```

Длина префикса может пропускаться, отдельный адрес считается хост-маршрутом, действие без учёта регистра; строки стоят перед собственными правилами конфигурации как правила модуля вместе со строками `[Rule]`, а пропуск раздела означает отсутствие таких правил.

## <span class="concord-new-title">reject</span> {#ip-rewrite-reject}

```text
[IP Rewrite]
10.0.0.0/8 = reject
10.1.0.0/8 = REJECT
```

Отклонить, соответствует политике `REJECT`.

## <span class="concord-new-title">drop</span> {#ip-rewrite-drop}

```text
[IP Rewrite]
192.168.1.10 = drop
```

Молча отбросить, соответствует политике `REJECT-DROP`.
