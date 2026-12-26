# 管理脚本 {#script-providers}

`script-providers` 以脚本名称为键保存脚本本体，名称会与 `http.script`、`cron.script` 中的 `name` 对应；同一个脚本名可以在多处被引用：

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
  daily:
    payload: |
      $done();
```

模块在同一项中按 `url`、`path`、`payload` 的顺序选择脚本本体：先看 `url`，没有再看 `path`，最后使用 `payload`。

## url {#url}

```yaml
    url: https://cdn.test/clean.js
```

类型：字符串。设置后优先于同项的 `path` 与 `payload`，脚本本体从该地址加载，地址解析规则与 `path` 相同；省略时继续查看同项的 `path`，再没有才使用 `payload`。

## path {#path}

```yaml
    path: clean.js
```

类型：字符串。以 `http://` 或 `https://` 开头时按远程 URL 读取；其他写法必须对应模块附件，缺少附件时该脚本会被忽略。`url` 已提供时以 `url` 为准；`url` 和 `path` 都未提供时才使用 `payload`。

## payload {#payload}

```yaml
    payload: |
      $done();
```

类型：字符串，内容为完整脚本源码。它只在同项没有 `url` 与 `path` 时生效；模块会把内联内容写成资源文件，供引用该名称的脚本规则读取。
