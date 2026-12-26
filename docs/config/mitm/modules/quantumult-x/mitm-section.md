# MitM 段 {#mitm}

`[mitm]` 段集中放置 MITM 相关的键值设置，沿用 Surge 同名段的写法，并接受 Quantumult X 自己的源地址与校验键。

```text
[mitm]
hostname = *.example.com
skip_validating_cert = true
h2 = true
```

### 行形 {#mitm-form}

本段只使用 `名 = 值` 形式的键值行，键名不区分大小写，等号两侧的空白不计。

### 省略时 {#mitm-omitted}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

`hostname`、`skip_validating_cert`、`skip_src_ip` 也可以写成裸行；其余键只在本段内读取。

### 同 Surge `[MITM]` {#mitm-surge}

两边共有的键沿用 Surge `[MITM]` 的语义，例如 `hostname` 的匹配方式、`hostname-disabled` 的删除规则与 `h2` 开关。

### 落入位置 {#mitm-targets}

各键的取值最终进入 `mitm.hostname`、`mitm.hostname-disabled`、`mitm.h2`、`mitm.skip-server-cert-verify-hostname` 或 `mitm.client-source-address`；具体取值和默认见 [MITM 键](mitm.md)。

### 其他段 {#other-sections}

片段中若出现 `[General]`、`[Rule]`、`[Script]` 等其他段，按 [Surge 模块](../surge/index.md)的语义读取。
