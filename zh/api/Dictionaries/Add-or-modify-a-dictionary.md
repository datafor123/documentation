---
source: e4e33231ab
title: 新增或修改数据字典
description: 新建或修改数据字典，用一条 SQL 把库里存的键对应到要显示的值。
---

新建一个数据字典；传了 `id` 就是修改已有的字典。字典的 SQL 第一列返回键，第二列返回显示值。在模型里，它作为成员格式化用在属性上。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/dict/update` |
| 所需权限 | 任何已登录用户，但要对 `dbconn` 有**查看**权限。修改字典还要求是字典的创建人或管理员。 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | form | string | 修改时必填 | 字典 ID，用[查询数据字典](/api/Dictionaries/Get%20dictionaries/)取得。新建时不传。 |
| `name` | form | string | 是 | 字典名称，不能重复。模型按这个名称引用字典。 |
| `type` | form | string | 是 | 填 `2`（SQL）。控制台创建的就是这种类型。 |
| `dbconn` | form | string | 是 | 在哪个连接上执行 SQL。 |
| `detail` | form | string | 是 | 一条只读的 `SELECT`，第一列是键，第二列是显示值。 |
| `schema` | form | string | 否 | SQL 使用的模式。 |
| `default` | form | string | 否 | 字典里没有的键，显示成什么文字。 |
| `expire` | form | integer | 否 | 字典值缓存多少秒。不填、填 `0` 或负数，缓存一天。 |
| `desc` | form | string | 否 | 描述。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/update" \
  --data-urlencode "name=product_names" \
  --data-urlencode "type=2" \
  --data-urlencode "dbconn=Sales DW" \
  --data-urlencode "detail=select product_id, product_name from public.product" \
  --data-urlencode "default=Unknown product" \
  --data-urlencode "expire=3600"
```

```json
{ "success": true, "msg": "success", "startQuote": "\"", "endQuote": "\"" }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，并带有 `msg`。

| `msg` | 原因 |
| --- | --- |
| `type of sql must specify a connection` | 没有传 `dbconn`。 |
| `no permission to read connection "<name>"` | 调用方对 `dbconn` 没有**查看**权限。 |
| SQL 校验信息 | `detail` 不是单条只读 `SELECT`，或者非管理员用了不允许的函数。 |
| `no permission`（`code` 为 403） | 字典是别人创建的，而调用方不是管理员，不能修改。 |
| `not exist` | 没有这个 `id` 的字典。 |

相关页面：[数据字典](/documentation/Tools/Data-Dictionary/)
