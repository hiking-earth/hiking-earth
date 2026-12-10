# 10-部署上架

| 路径 | 内容 |
|---|---|
| `部署与发布/` | 静态备用站配置、域名/备案与上架说明 |
| `build/` | `sites-vite-plugin`（被根 `vite.config.ts` 引入，移动后需同步改引用） |

主站为 Cloudflare Workers，构建产物在 `dist/`，部署配置由构建输出 `dist/server/wrangler.json`。发布与回滚手册见 `01-需求与架构设计/项目文档/发布与回滚手册-v024.md`。
