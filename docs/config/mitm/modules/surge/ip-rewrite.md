# <span class="concord-new-title">IP 重写</span> <span class="concord-new-badge">✦ Concord 新增</span> {#ip-rewrite-page}

## <span class="concord-new-title">`[IP Rewrite]`</span> {#ip-rewrite}

```text
[IP Rewrite]
10.0.0.0/8 = reject
192.168.1.10 = drop
```

前缀长度可省，单个地址按主机路由计。

### <span class="concord-new-title">位置</span>

行排在配置自身规则之前，与 `[Rule]` 行同属模块规则。

### <span class="concord-new-title">动作的大小写</span>

动作不区分大小写。

### <span class="concord-new-title">省略</span>

省略本段时没有这类规则。

## <span class="concord-new-title">reject</span> {#ip-rewrite-reject}

```text
[IP Rewrite]
10.0.0.0/8 = reject
10.1.0.0/8 = REJECT
```

拒绝，对应 `REJECT` 策略。

## <span class="concord-new-title">drop</span> {#ip-rewrite-drop}

```text
[IP Rewrite]
192.168.1.10 = drop
```

静默丢弃，对应 `REJECT-DROP` 策略。
