# <span class="concord-new-title">IP Rewrite</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#ip-rewrite-page}

## <span class="concord-new-title">`[IP Rewrite]`</span> {#ip-rewrite}

```text
[IP Rewrite]
10.0.0.0/8 = reject
192.168.1.10 = drop
```

Длину префикса можно опустить, отдельный адрес считается хостовым маршрутом.

### <span class="concord-new-title">Позиция</span>

Строки встают перед собственными правилами конфигурации, вместе со строками `[Rule]` как правила модуля.

### <span class="concord-new-title">Регистр действий</span>

Действия не зависят от регистра.

### <span class="concord-new-title">Пропуск</span>

Пропуск раздела означает отсутствие таких правил.

## <span class="concord-new-title">reject</span> {#ip-rewrite-reject}

```text
[IP Rewrite]
10.0.0.0/8 = reject
10.1.0.0/8 = REJECT
```

Отклонение, соответствует политике `REJECT`.

## <span class="concord-new-title">drop</span> {#ip-rewrite-drop}

```text
[IP Rewrite]
192.168.1.10 = drop
```

Молча отбрасывается, соответствует политике `REJECT-DROP`.
