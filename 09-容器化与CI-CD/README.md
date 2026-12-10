# 09-容器化与 CI / CD（索引）

**注意**：GitHub Actions 只识别仓库根 `.github/workflows/`，workflow 文件无法物理搬到本目录，此处仅作索引。

| Workflow | 触发 | 作用 |
|---|---|---|
| `ci.yml` | push/PR 到 main | 装依赖、lint、build、跑回归测试 |
| `clients.yml` | `02-前端多端/clients/**` 变更 | 客户端类型检查、H5 与小程序构建 |
| `web-candidate.yml` | 手动 | 产出网站候选包（调用 `12-本地运行/scripts/build-web-candidate.mjs`） |
| `static-fallback-pages.yml` | 手动 | 生成 GitHub Pages 静态备用站 |

无 Dockerfile；运行时为 Cloudflare Workers，部署说明见 `10-部署上架/部署与发布/`。
