# rule-provider

在 `rule-providers` 下可以声明命名规则集合，供 [`RULE-SET`](../rules/index.md#rule-set) 规则引用；集合文件格式见[规则集合内容](content.md)。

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

必填，例如 `google`，不能与其他规则集合重名；`RULE-SET` 用这个名字找到集合。

## type

必填，指定集合的来源，可取 `http`、`file` 或 `inline`。

## url

`http` 类型必填，集合内容从这个地址下载。

## path

集合文件的路径，必须位于主目录内部，且不能位于 `etag-cache/` 内；指向主目录之外或经过符号链接的路径会被拒绝。

`file` 类型必须配置该项，程序从该文件读取内容，并在文件变化后自动重新加载。

`http` 类型可选，用作下载内容的缓存路径。不填时缓存到主目录的 `rules/` 下，文件名是 URL 的 MD5。

`inline` 类型不读取此项。

## interval

`http` 类型的更新周期，单位秒。写 `0` 或省略表示不按间隔更新；写正数时首次加载失败会持续重试直到成功。

`http` 类型的更新使用由 [`etag-support`](../general.md#etag-support)（默认 `true`）控制的 ETag 条件请求。

## proxy

只对 `http` 类型有效，表示下载和更新经过的节点、代理组或 `DIRECT`。

## behavior

集合条目的解释方式，可取 `domain`、`ipcidr` 或 `classical`，各自对应不同的内容写法，应按实际内容填写。

`behavior` 也可以省略，此时由内容自行推断，规则见[规则集合内容](content.md)。

## format

文件的组织格式，可取 `yaml`、`text`、`mrs` 或 `domain-set`；省略时同样由内容推断，推断规则见[规则集合内容](content.md)。

`inline` 类型不按 `format` 解析内容，条目只依据 `behavior` 读取；`behavior` 省略时由条目推断。

`mrs` 是二进制格式，`behavior` 只支持 `domain` 或 `ipcidr`。`domain-set` 是逐行域名列表，`behavior` 只支持 `domain`（或省略）；其中以 `.` 开头的行会同时覆盖该域名本身，细节见[规则集合内容](content.md#domain-set)。

## size-limit

只对 `http` 类型生效，是下载文件的大小上限，单位字节。

填入正数时以该值为准；`0`、负数或省略时为 64 MiB。更新内容超过上限会失败，并保留此前已经加载的集合内容。

## header

只对 `http` 类型生效，用于添加自定义 HTTP 请求头。每个头名对应一个字符串列表，也可以直接写成单个字符串。

## payload

集合条目列表。`inline` 时它本身就是集合；`file` 或 `http` 时则作为首次加载成功前的备用内容。

条目按照 `behavior` 解释，与 `format` 无关；`behavior` 省略时由条目推断。具体写法见[规则集合内容](content.md)。
