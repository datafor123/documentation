---
source: 338dbf430a
title: 升级模型
description: 把旧版模型编辑器保存的模式文件转换成当前格式，只返回结果，不保存。
---

把旧版模型编辑器保存的 Mondrian 4 模式（schema）转换成当前格式，返回转换后的 XML。这个接口不保存任何内容，转换结果要用[新增或修改模型](/api/Models/Add%20or%20modify%20a%20model/)发布。

转换时做三件事：

- 把 `ForeignKeyLink` 和 `ReferenceLink` 关联改成 `TableLink`。`TableLink` 可以表示连接类型，以及一对多、多对多关联。
- 添加一个统计事实表行数的度量。
- 删除自动生成的属性和空注释。

Mondrian 3 的模式，以及已经是当前格式的模式，原样返回。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/mondrian/upgrade` |
| 所需权限 | 任何已登录用户 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `xml` | body | string | 是 | 模式 XML。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/upgrade" \
  -H "Content-Type: application/json" \
  -d '{ "xml": "<Schema name=\"SalesModel\" metamodelVersion=\"4.0\" ...>...</Schema>" }'
```

```json
{
  "success": true,
  "code": "200",
  "data": "<?xml version=\"1.0\" encoding=\"UTF-8\"?><Schema name=\"SalesModel\" ...>...</Schema>"
}
```

## 错误码

| `code` | 原因 |
| --- | --- |
| `500` | XML 解析或转换失败，原因见 `msg`。 |

相关页面：[下载单个模型](/api/Models/Download%20a%20model/)
