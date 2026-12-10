# 06-存储层（索引）

| 层 | 位置 |
|---|---|
| 网站数据模块 | 仓库根 `data/`（目录源、限制、离线地图清单、场景图索引） |
| 表结构与迁移 | `04-后端业务与Agent服务/后端/db/`、`04-后端业务与Agent服务/后端/drizzle/` |
| ORM 配置 | 仓库根 `drizzle.config.ts`（`sqlite` 方言） |
| 静态数据快照 | 仓库根 `public/static/`、`public/downloads/` |

生成迁移：`npm run db:generate`。
