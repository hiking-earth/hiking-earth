# 12-本地运行

| 路径 | 内容 |
|---|---|
| `scripts/` | 构建与校验脚本（`prepare-client.mjs`、`stamp-service-worker.mjs`、`build-web-candidate.mjs`、`check-brand-palette.mjs`、`export-earth-texture.mjs`、`pinned-client-source.mjs`、`release-manifest.mjs`、`build-preview-current-client.mjs`、`prepare-static-fallback.py`） |

脚本用 `new URL('../../', import.meta.url)` 定位仓库根，移动本目录时需同步修改。

本地启动（在仓库根执行）：

```bash
nvm use            # 或参照根 .nvmrc（Node 22）
npm run setup      # 根依赖 + 02-前端多端/clients/app + clients/desktop
npm run dev        # 网站 http://localhost:8080/
```
