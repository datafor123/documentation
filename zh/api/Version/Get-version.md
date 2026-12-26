---
source: c0bc421f9e
title: 查询版本
description: 查询服务器安装的 Datafor 版本，以及有没有更新的版本发布。
---

返回服务器安装的 Datafor 版本和已发布的最新版本。有些接口在不同版本之间有变化，调用之前可以先看 `current`，确认服务器是哪个版本。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor/api/version/info` |
| 所需权限 | 任何人 |
| 内容类型 | 无 |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `refresh` | query | boolean | 否 | `true` 让服务器先查一次最新版本再返回。默认 `false`，返回上一次查到的结果。 |

服务器启动 1 秒后上网查一次最新版本，之后每天查一次。查的是 GitHub 上发布的版本文件，不通时改用 SourceForge。服务器不能上网时，查询失败也不会有提示，`newest` 一直为空。

## 示例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/version/info"
```

```json
{
  "success": true,
  "current": {
    "version": "11.00",
    "branch": "commercial",
    "buildId": "datafor-2026-11-16-120000"
  },
  "newest": {
    "version": "11.00",
    "branch": "commercial",
    "buildId": "datafor-2026-11-16-120000"
  },
  "status": 0
}
```

| 字段 | 说明 |
| --- | --- |
| `current` | 已安装的版本，包括 `version`、`branch` 和 `buildId`（构建日期），读自 `pentaho-solutions/system/datafor/version.xml`。 |
| `newest` | 已发布的最新版本，字段相同。第一次查询成功之前是 `{}`。 |
| `status` | `1`：有更新的版本，即 `version` 更高，或者 `version` 相同但 `buildId` 更晚。`0`：已经是最新版本。`-1`：安装的比已发布的还新，例如预发布的构建。 |

第一次查询成功之前，`status` 也是 `1`，所以要和 `newest` 一起看：`newest` 为空，说明还没有比较过。

## 错误码

版本信息读取失败时，`success` 为 `false`，`msg` 为 `cannot fetch version info`。

相关页面：[2026 年 12 月 11.00 版](/release/11.00/)
