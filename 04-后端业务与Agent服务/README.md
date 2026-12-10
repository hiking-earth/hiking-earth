# 04-后端业务与 Agent 服务

| 路径 | 内容 |
|---|---|
| `后端/worker/index.ts` | Cloudflare Workers 入口（`vite.config.ts` 的 `main` 指向此处） |
| `后端/db/schema.ts` | Drizzle 数据表定义 |
| `后端/drizzle/` | 迁移文件与 meta（`drizzle.config.ts` 的 `out` 指向此处） |
| `后端/examples/d1` | D1 示例配置 |

改路径后需同步 `vite.config.ts`、`drizzle.config.ts`、`08-测试与安全加固/tests/rendered-html.test.mjs`。
