# rule-provider

`rule-providers` 定义规则集合，供 [`RULE-SET`](../rules/index.md#rule-set) 引用，集合内容见[规则集合内容](content.md)。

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

必须，如 `google`，不能重复，`RULE-SET` 以此名称引用。

## type

必须，`provider` 类型，可选值 `http` / `file` / `inline`。

## url

`http` 类型必须，集合内容从此地址下载。

## path

文件路径，须在主目录（由启动参数 `-d` 配置）之内，指向主目录之外或经过符号链接的路径会被拒绝。

`file` 类型必须，内容从此文件读取，文件变化后自动重新加载。

`http` 类型可选，下载内容缓存在此路径。不填时缓存到主目录下 `rules/` 中，以 url 的 MD5 命名。

`inline` 类型不读此项。

## interval

`http` 类型的更新间隔，单位秒。`0` 或不填表示不按间隔更新。

## proxy

仅 `http` 类型。经过指定代理进行下载/更新，填写节点、代理组或 `DIRECT`。

## behavior

行为，可选值 `domain` / `ipcidr` / `classical`，对应不同的内容写法，请按实际内容填写。

也可省略，由内容推断，见[规则集合内容](content.md)。

## format

格式，可选值 `yaml` / `text` / `mrs` / `domain-set`。也可省略，由内容推断，见[规则集合内容](content.md)。

`inline` 类型不读此项，条目只按 `behavior` 读取；`behavior` 省略时由条目推断。

`mrs` 为二进制格式，`behavior` 仅支持 `domain` / `ipcidr`。`domain-set` 为逐行域名列表，`behavior` 仅支持 `domain`（或省略），其中以 `.` 开头的行同时覆盖该域名本身，见[规则集合内容](content.md#domain-set)。

## size-limit

仅 `http` 类型，下载文件的大小上限，单位字节。

填正数时以该值为上限；`0`、负数或不填时为 64 MiB。超过上限的更新失败，保留此前已加载的内容。

## header

仅 `http` 类型。自定义 http 请求头，头名对应字符串列表，也可写单个字符串。

## payload

集合内容列表。`inline` 类型即集合本身；`file` / `http` 类型为首次加载成功前使用的内容。

条目按 `behavior` 读取，不按 `format`；`behavior` 省略时由条目推断。写法见[规则集合内容](content.md)。
