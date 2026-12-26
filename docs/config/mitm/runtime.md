---
description: "Concord MITM 脚本运行时 API：$request、$response、$done 与全局对象。"
---

# 运行时 API {#runtime}

每次脚本执行都会新建独立的 QuickJS 运行时，本次运行中挂到全局的变量不会保留到下一次执行。

## $done {#runtime-done}

调用 `$done(...)` 提交结果并结束本次运行，结果只取第一次调用。

## return {#runtime-return}

脚本源码顶层允许直接使用 `return`；只因此无法按普通脚本编译的代码会作为函数体执行。

- [请求与响应对象](runtime-request-response.md)
- [$done](runtime-done.md)
- [全局对象](runtime-globals.md)
- [Quantumult X 兼容对象](runtime-quantumult-x.md)
