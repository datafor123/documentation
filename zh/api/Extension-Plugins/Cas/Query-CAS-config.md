---
source: 233538f126
title: 查询 CAS 配置
description: 读取 CAS 单点登录的设置。
---

返回 CAS 单点登录的设置，和控制台**CAS 设置**里的一致。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-cas/api/query` |
| 所需权限 | 管理员。需要已安装 CAS 插件。 |
| 内容类型 | `application/json` |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-cas/api/query" \
  -H "Content-Type: application/json" -d '{}'
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "enable": "1",
    "type": "jasig",
    "center_url": "https://cas.example.com/cas",
    "login_url": "https://cas.example.com/cas/login",
    "logout_url": "https://cas.example.com/cas/logout",
    "inituser": "1",
    "initroles": ["SYS_Reader"],
    "ignoreList": ["/plugin/datafor-modeler/api", "/Login"],
    "includeList": []
  }
}
```

各字段的含义见[保存 CAS 配置](/api/Extension%20Plugins/Cas/Save%20CAS%20config/)。支持哪些 CAS 服务端类型，用 `GET /plugin/datafor-cas/api/type/list` 查询。

相关页面：[CAS 认证](/documentation/System/CAS-Authentication/)
