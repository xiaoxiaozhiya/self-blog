# 博客后端数据库结构与字段规则说明书

本文档描述 MongoDB 集合（表）结构、字段类型与约束，适配 NestJS + Mongoose 实现。数据库连接使用 `MONGO_URI`（默认：`mongodb://localhost:27017/blog`）。

## 集合与索引概览

- authors
  - 唯一索引：`slug`
- tags
  - 唯一索引：`slug`
- categories
  - 唯一索引：`slug`
- assets
  - 唯一（稀疏）索引：`hash`
- posts
  - 唯一索引：`slug`
  - 复合索引：`{ status: 1, publishedAt: -1 }`

## authors（作者）
- nickname: string, 必填
- slug: string, 必填，唯一，小写短横线（例：`john-doe`）
- avatar: string, 可选（URL 或资源 ID）
- qqEmail: string, 可选，邮箱
- github: string, 可选（账号或 URL）
- bio: string, 可选，Markdown
- bioHtml: string, 可选，HTML
- role: enum（author|editor|admin），默认 `author`
- status: enum（active|inactive），默认 `active`
- postsCount: number，默认 0（可冗余提升查询性能）
- createdAt/updatedAt: Date，自动（timestamps）

规则：
- `slug` 必须唯一，小写并使用短横线分隔。
- 邮箱格式需合法。

## tags（标签）
- name: string, 必填
- slug: string, 必填，唯一，规则同上
- description: string, 可选
- color: string, 可选（CSS 颜色值）
- icon: string, 可选
- usageCount: number，默认 0
- createdAt/updatedAt: Date，自动

规则：
- 标签用于文章的分类/筛选，`usageCount` 可在业务层累加。

## categories（分类，可选）
- name: string, 必填
- slug: string, 必填，唯一
- description: string, 可选
- color: string, 可选
- icon: string, 可选
- parentId: ObjectId（Category），可选
- path: string[]，可选（层级路径）
- usageCount: number，默认 0
- createdAt/updatedAt: Date，自动

规则：
- 支持树状分类，`parentId` 指向父分类。
- `path` 可用于快速构建面包屑与层级查询。

## assets（资源/图片）
- url: string, 必填
- fileName: string, 可选
- mimeType: string, 可选
- size: number, 可选
- width: number, 可选
- height: number, 可选
- dominantColor: string, 可选
- alt: string, 可选
- source: enum（uploaded|external），默认 `uploaded`
- hash: string, 可选，唯一（稀疏）
- license/copyright/author: string, 可选
- usedBy: string[]，可选（引用的 postId 等）
- createdAt/updatedAt: Date，自动

规则：
- `hash` 可用于去重（例如内容相同的图片）。

## posts（文章）
- title: string, 必填
- slug: string, 必填，唯一
- summary: string, 可选
- coverImage: ObjectId（Asset），可选
- authorId: ObjectId（Author），必填
- tags: ObjectId[]（Tag），默认 []
- categories: ObjectId[]（Category），默认 []
- contentMarkdown: string, 可选
- contentHtml: string, 可选
- toc: { id:string, text:string, depth:number }[]，可选，默认 []
- images: ObjectId[]（Asset），可选，默认 []
- wordCount: number，默认 0
- readingTimeMinutes: number，默认 0
- status: enum（draft|scheduled|published|archived），默认 `draft`
- visibility: enum（public|unlisted|private），默认 `public`
- publishedAt: Date，可选
- viewCount: number，默认 0
- likeCount: number，默认 0
- commentCount: number，默认 0
- seo: 对象（title/description/keywords/canonicalUrl/ogImage），可选
- isFeatured: boolean，默认 false
- pinWeight: number，默认 0
- seriesId: ObjectId（Series），可选（当前未实现该集合）
- mdMeta: any，可选（frontmatter 抽取）
- publishedRevision: number，默认 0
- lastBuildAt: Date，可选
- createdAt/updatedAt: Date，自动

规则：
- 列表页主要使用：`title|summary|coverImage|publishedAt|tags|authorId|readingTimeMinutes|viewCount`
- 详情页需要：`contentHtml|toc|images|seo` 等；作者信息从 `authors` 关联获取。
- 发布流程建议：保存草稿时预处理（Markdown→HTML、TOC、字数与阅读时长），发布时设置 `status=published` 与 `publishedAt`。

## 初始化与维护
- 初始化脚本：`npm run db:init`
  - 作用：连接数据库并对 `authors|tags|categories|assets|posts` 集合执行 `syncIndexes`，确保集合与索引创建。
  - 依赖：`.env` 中的 `MONGO_URI`
- 索引变更：如更新 Schema 索引，重新运行 `db:init` 或在应用启动时开启 `autoIndex`（当前已启用）。

## 命名与校验规范
- slug：全小写、短横线连接，正则：`^[a-z0-9]+(?:-[a-z0-9]+)*$`
- email：合法邮箱格式（如 `qqEmail`）
- URL 字段：需为合法 URL（如 `avatar`、`assets.url`）
- 引用字段：以 ObjectId 存储，服务层负责校验引用对象是否存在。

## 数据生命周期建议
- 文章删除：谨慎操作，建议软删除或归档（`archived`）
- 统计字段：`viewCount|likeCount|commentCount` 在接口层累加，按需聚合到日统计集合（后续可扩展）。
- 图片引用：资源删除前需检查 `usedBy`，避免悬挂引用。

---
如需扩展评论、系列、每日统计等集合，可基于上述规范新增对应集合与索引规则。