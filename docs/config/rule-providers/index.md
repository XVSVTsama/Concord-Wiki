# rule-provider

`rule-providers` 定义规则集合，供 [`RULE-SET`](../rules/index.md#rule-set) 规则引用。集合内容见[规则集合内容](content.md)。

```{.yaml linenums="1"}
rule-providers:
  google:
    type: http
    path: ./rule1.yaml
    url: "https://raw.githubusercontent.com/../Google.yaml"
    interval: 600
    proxy: DIRECT
    behavior: classical
    format: yaml
    size-limit: 0
    header:
      User-Agent:
      - "concord"
      Authorization:
      - 'token 1231231'
    payload:
      - 'DOMAIN-SUFFIX,google.com'
```

## name

必须，如 `google`，不能重复。`RULE-SET` 以此名称引用集合。

## type

必须，`provider` 类型，可选 `http` / `file` / `inline`。

## url

类型为 `http` 时必须配置，集合内容从此地址下载。

## path

文件路径，位于主目录（由启动参数 `-d` 配置）之内；指向主目录之外的路径、或经过符号链接的路径会被拒绝。

`file` 类型必须配置，集合内容从此文件读取，文件变化后自动重新加载。`http` 类型可选，下载内容缓存在此路径；不填写时缓存到主目录下 `rules/` 中以 url 的 MD5 命名的文件。

## interval

`http` 类型的更新间隔，单位为秒。`0` 或不填写表示不按间隔更新。

## proxy

经过指定代理进行下载/更新，填写节点或代理组名。

## behavior

行为，可选 `domain` / `ipcidr` / `classical`，对应不同格式的 rule-provider 文件内容，请按实际内容填写。也可以省略，由内容推断，见[规则集合内容](content.md)。

## format

格式，可选 `yaml` / `text` / `mrs` / `domain-set`。也可以省略，由内容推断，见[规则集合内容](content.md)。

`mrs` 为二进制格式，`behavior` 仅支持 `domain` / `ipcidr`。`domain-set` 为逐行域名列表，`behavior` 仅支持 `domain`（或省略），其中以 `.` 开头的行同时覆盖该域名本身，见[规则集合内容](content.md#domain-set)。

## size-limit

限制下载文件的最大大小，单位为字节。填写正数时以该值为上限；`0`、负数或不填写时上限为 64 MiB。超过上限的更新会失败，并保留此前已加载的内容。

## header

自定义 http 请求头，每个头名对应一个字符串列表。

## payload

集合内容列表。`type` 为 `inline` 时即为集合本身；`file` / `http` 类型时作为首次加载成功之前使用的内容。内容写法见[规则集合内容](content.md)。
