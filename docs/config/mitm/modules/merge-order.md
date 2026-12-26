---
description: "Concord MITM 模块：合并顺序与远程文件。"
---

# `modules` {#merge-order}

多个模块合并时，模块之间的先后顺序与 `mitm.modules` 中的排列顺序一致。

所有模块产生的规则排在配置本身规则的之前。

模块引用的规则集会被注册成规则提供者（rule-provider），供合并后的规则使用。

模块 `hostname` 中带 `%INSERT%` 的行插在配置自身 `hostname` 之后、其他模块的追加行之前。

带 `%APPEND%` 的行以及没有标记的行统一排在配置 `hostname` 和全部 `%INSERT%` 行之后。

`hostname-disabled`、`client-source-address` 和免校验主机列表接在配置中对应列表的后面。

重写行、Map Local 与脚本行都接在配置自身同类行的后面，并按模块顺序排列。

`nameserver-policy` 与 `hosts` 中相同域名的条目会覆盖配置里的原有条目；模块之间后应用者覆盖先应用者。

`nameserver` 等 DNS 列表按模块标记决定插到配置列表前面、追加到后面或整体替换，具体写法见各格式页面。

只要任意一个模块启用了 `h2`，合并后的配置就会开启 `h2`。

模块引用的脚本、Map Local 数据文件与 jq 文件既可以指向附件，也可以写远程 URL，由内核下载并保存到资源目录。

## 就绪后 {#remote-files-ready}

远程文件下载并写入资源目录后，引用该文件的行才开始生效；下载失败时会保留此前已经保存的同名文件。

## MITM 关闭时 {#remote-files-mitm-off}

当 `mitm.enable` 为 `false` 时，不会去抓取模块引用的远程文件。
