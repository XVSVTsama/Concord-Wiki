---
description: "Concord MITM 模块：合并顺序与远程文件。"
---

# <span class="concord-new-field">`modules`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#merge-order}

合并结果中，模块之间按 `modules` 的顺序。

模块规则排在配置自身规则之前。

模块的规则集在合并结果中为规则提供者。

`hostname` 的 `%INSERT%` 行跟在配置 `hostname` 之后、其他模块的追加行之前。

`hostname` 的 `%APPEND%` 行与不带标记的行跟在配置 `hostname` 与全部 `%INSERT%` 行之后。

`hostname-disabled`、`client-source-address`、免校验主机跟在配置对应列表之后。

重写行、Map Local、脚本行跟在配置自身行之后。

`nameserver-policy`、`hosts` 条目同域名覆盖配置条目，模块间后者覆盖前者。

DNS 列表（`nameserver` 等）排在配置列表之前、之后，或替换它，见各格式页。

任一模块开启 `h2` 时，合并结果的 `h2` 开启。

脚本、Map Local 文件、jq 文件

## <span class="concord-new-field">就绪后</span> {#remote-files-ready}

远程文件就绪后，引用它的行生效。

## <span class="concord-new-field">MITM 关闭时</span> {#remote-files-mitm-off}

MITM 关闭时不抓取远程文件。
