---
source: 16a371b1fc
title: 查询血缘
description: 取得连接、模型和报表页面之间的血缘关系图。
---

返回连接、模型和页面（报表文件）之间的血缘关系图：模型从哪个连接取数，页面用了哪个模型，页面又链接到哪些页面。[查看血缘关系](/documentation/Lineage/Viewing-an-Items-Lineage/)和[血缘检查](/documentation/Lineage/Lineage-Check/)用的就是这份数据。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/lineage/link` |
| 所需权限 | 任何已登录用户。图里只有调用方有权查看的模型和文件。 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `pathIds` | body | string[] | 否 | 页面在资料库（repository）里的路径，例如 `/public/Sales/Sales overview.datafor`。 |
| `schemas` | body | string[] | 否 | 模型名称。 |
| `connections` | body | string[] | 否 | 连接名称。 |

按 `pathIds` > `schemas` > `connections` 的顺序，第一个不为空的列表决定从哪里查起，排在后面的列表只用来缩小结果：

| 传什么 | 返回什么 |
| --- | --- |
| `pathIds` | 这些页面、它们链接到的页面、用到的模型，以及模型的连接。同时传 `schemas`，只保留用到其中某个模型的页面。 |
| `schemas` | 这些模型、它们的连接、使用它们的页面，以及这些页面链接到的页面。同时传 `connections`，只保留从其中某个连接取数的模型。 |
| `connections` | 这些连接、从中取数的模型，以及使用这些模型的页面。 |
| 都不传（`{}`） | `/public` 和调用方主文件夹里所有有权查看的页面，以及所有有权查看的模型。这时不返回连接节点，`connection/...` 形式的 ID 只出现在 `links` 里。 |

没有传 `pathIds` 时，只在 `/public` 和调用方的主文件夹里查找页面。

## 示例

查询哪些页面依赖某个模型，同时返回模型的连接：

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/lineage/link" \
  -H "Content-Type: application/json" \
  -d '{"schemas": ["Sales"]}'
```

```json
{
  "success": true,
  "objs": [
    {
      "lid": "schema/Sales",
      "type": "schema",
      "name": "Sales",
      "title": "Sales",
      "canRead": true,
      "dataSource": {"name": "SalesDB", "canRead": true, "canManage": true}
    },
    {
      "lid": "/public/Sales/Sales overview.datafor",
      "type": "page",
      "id": "<file-id>",
      "name": "Sales overview.datafor",
      "title": "Sales overview",
      "path": "/public/Sales/Sales overview.datafor",
      "canRead": true,
      "schemas": ["Sales"]
    },
    {
      "lid": "connection/SalesDB",
      "type": "connection",
      "name": "SalesDB",
      "title": "SalesDB",
      "canRead": true
    }
  ],
  "links": [
    {"sourceLid": "connection/SalesDB", "targetLid": "schema/Sales"},
    {"sourceLid": "schema/Sales", "targetLid": "/public/Sales/Sales overview.datafor"}
  ]
}
```

响应外层没有 `code`/`data`。

| 字段 | 说明 |
| --- | --- |
| `objs` | 节点。`type` 是 `connection`（连接）、`schema`（模型）或 `page`（页面）。 |
| `objs[].lid` | 节点 ID，`links` 里引用的就是它。连接是 `connection/<name>`，模型是 `schema/<name>`，页面是文件路径。 |
| `objs[].schemas` | 页面才有：用到的模型。 |
| `objs[].refFiles` | 页面才有：链接到的页面，例如通过钻取。 |
| `objs[].exist` | 链接到的页面已经不存在时为 `false`。 |
| `objs[].canRead`、`objs[].msg` | 调用方无权查看连接时，`canRead` 为 `false`，原因在 `msg` 里。 |
| `links` | 连线，从 `sourceLid` 指向 `targetLid`：连接 → 模型，模型 → 页面，页面 → 链接到的页面。 |

页面还带有 `pathTitle`、`createdDate`、`lastModifiedDate`、`versionId` 和 `hidden`；模型还带有模型列表里的字段，例如 `owner` 和 `lastModifiedDate`。

## 错误码

传了不存在的名称，调用不会失败：不存在或无权查看的模型不返回，读不到的页面路径直接跳过。请求体不是 JSON 时，返回 HTTP 500 错误。

相关页面：[查看血缘关系](/documentation/Lineage/Viewing-an-Items-Lineage/)
