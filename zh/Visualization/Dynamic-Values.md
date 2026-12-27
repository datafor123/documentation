---
source: 53535df2a4
title: 动态值
description: 在文字、形状、图片网址和网页地址里插入参数值、筛选器选中值、日期、当前用户和报表名。
---

# 动态值

动态值是写在双花括号里的占位符，打开报表时换成实际的值，之后筛选器或参数变化，内容也跟着更新。例如 `Sales report for {{filter.Region}}, {{date:YYYY-MM-DD}}`。

## 插入动态值

文本和形状在**样式 › 内容**（或**文字**）**› 插入动态值**里插入，富文本用工具栏上的**插入动态值**。也可以直接输入占位符。

![在文本组件里插入动态值](./images/text-dynamic-values.png)

| 占位符 | 换成什么 | 菜单项 |
| --- | --- | --- |
| `{{param.NAME}}` | 报表参数或全局参数的值，也可以是系统变量，例如 `{{param.system.username}}` | **报表参数的值** |
| `{{filter.NAME}}` | 标题或字段名为 NAME 的筛选器的选中值。这个筛选器是*全部*，或者没有这个筛选器时，取页面图表里通过联动选中的 NAME 字段的成员；什么都没选中，就是*全部* | **筛选器当前选中的值**，以及**图表联动字段**一组 |
| `{{date}}`、`{{date:FORMAT}}` | 打开或刷新报表的日期和时间，默认格式是 `YYYY-MM-DD` | **今天的日期** |
| `{{user.name}}` | 当前登录的用户 | **当前用户** |
| `{{page.title}}` | 报表名称 | **报表名** |

日期格式可以用这些代码：`YYYY`、`YY`、`MM`、`M`、`DD`、`D`、`HH`、`H`、`mm`、`ss`。例如 `{{date:DD/MM/YYYY HH:mm}}`。

报表里有参数或筛选器时，菜单会逐个列出名称。没有的话，插入的占位符不带名称（`{{param.}}`），在点号后面补上即可。

## 显示规则

- 编辑时看到的是占位符，查看报表时看到的是值。
- 参数名或筛选器名不存在，编辑时保留原样，报表里显示为空白。
- 筛选器选中了多个值，会连成一段文字。
- 参数的值先看绑定了这个参数的筛选器，再看 URL（`?NAME=value`），最后用默认值。
- 用在图片网址和网页地址里时，值会做 URL 编码。

## 可以用在哪里

文本、形状里的文字、富文本、图片网址、网页地址，以及[显示条件](/documentation/Visualization/Click-Actions-and-Visibility/)的规则。组件标题用的是另一种写法 `${NAME}`，见[在组件标题中使用参数](/documentation/Analysis/Creating-Parameters/#component-titles)。

相关主题：[创建参数](/documentation/Analysis/Creating-Parameters/) · [文本](/documentation/Visualization/Text/)
