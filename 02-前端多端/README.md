# 02-前端多端

| 路径 | 内容 |
|---|---|
| `website/` | 网站本体：`app/`、`components/`、`data/`、`public/`、`build/sites-vite-plugin`、next/vite/tsconfig/eslint 配置、`.openai/` |
| `clients/app/` | 统一 H5 客户端（uni-app 风格，Vite 构建，另出微信小程序） |
| `clients/desktop/` | Tauri 桌面端（Windows / macOS），图标与打包配置在 `src-tauri/` |
| `clients/shared/` | 设计令牌、网络中转、通用逻辑 |
| `clients/assets/` | 客户端图标与品牌资源 |

网站依赖统一安装在仓库根 `node_modules`（npm workspaces 提升），`website/` 与 `04-后端业务与Agent服务/后端/worker` 共用同一份依赖；Worker 的入口由 `website/vite.config.ts` 引用，因此 04 的 Worker 也参与网站构建。

常用命令（在仓库根执行，脚本转发到 website）：

```bash
npm run dev             # 网站，http://localhost:8080/
npm run dev:client      # H5 客户端
npm run dev:desktop     # 桌面端开发
npm run build           # 生产构建，产物在 website/dist
npm run build:desktop   # 构建 macOS .app
npm run check:client    # 客户端类型检查
```
