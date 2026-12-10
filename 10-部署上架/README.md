# 10-部署上架

| 路径 | 内容 |
|---|---|
| `部署与发布/` | 静态备用站配置、域名/备案与上架说明 |

Sites 构建插件已随网站项目移到 `02-前端多端/website/build/sites-vite-plugin`（由 `website/vite.config.ts` 引入）。

主站为 Cloudflare Workers，构建产物在 `02-前端多端/website/dist/`，部署配置由构建输出 `dist/server/wrangler.json` 提供；候选包归档由 `12-本地运行/scripts/build-web-candidate.mjs` 完成。发布与回滚手册见 `01-需求与架构设计/项目文档/发布与回滚手册-v024.md`。
