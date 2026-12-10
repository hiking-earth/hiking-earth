# 12-本地运行

| 路径 | 内容 |
|---|---|
| `scripts/` | 构建与校验脚本（`prepare-client.mjs`、`stamp-service-worker.mjs`、`build-web-candidate.mjs`、`check-brand-palette.mjs`、`export-earth-texture.mjs`、`pinned-client-source.mjs`、`release-manifest.mjs`、`build-preview-current-client.mjs`、`prepare-static-fallback.py`） |

脚本用 `new URL('../../', import.meta.url)` 定位**仓库根**（`repoRoot`）；网站侧写入目标（`public/`、`data/`、`dist/`）通过 `repoRoot/02-前端多端/website` 拼接。移动任一目录都要同步这两处。

本地启动（在仓库根执行）：

```bash
nvm use            # 或参照根 .nvmrc（Node 22）
npm run setup      # 根依赖（workspaces）+ 02-前端多端/clients/app + clients/desktop
npm run dev        # 网站 http://localhost:8080/
```

已知环境差异：`prepare-client.mjs` 在作者 Windows 的 Node 22.22.2 上会在纹理导出后 fail-fast（0xC0000409），CI 的 Linux Node 22.23.x 正常；遇到时以 CI 构建结果为准。
