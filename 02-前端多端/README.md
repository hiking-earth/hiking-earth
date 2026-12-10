# 02-前端多端

| 路径 | 内容 |
|---|---|
| `clients/app/` | 统一 H5 客户端（uni-app 风格，Vite 构建，另出微信小程序） |
| `clients/desktop/` | Tauri 桌面端（Windows / macOS），图标与打包配置在 `src-tauri/` |
| `clients/shared/` | 设计令牌、网络中转、通用逻辑 |
| `clients/assets/` | 客户端图标与品牌资源 |

网站前端（`app/`、`components/`、`public/`、`data/`）仍留在仓库根：vinext/Vite 要求 Next 风格路由目录与配置文件同级，移动会导致构建失败。

常用命令（在仓库根执行）：

```bash
npm run dev:client      # H5 客户端
npm run dev:desktop     # 桌面端开发
npm run build:desktop   # 构建 macOS .app
npm run check:client    # 客户端类型检查
```
