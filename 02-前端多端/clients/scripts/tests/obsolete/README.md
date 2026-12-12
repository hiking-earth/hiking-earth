# 已失效的旧布局测试

这三个用例属于仓库拆分期的双仓布局（`clients/site-release/`、`web/`），统一为单仓后这些目录已不存在，
因此它们断言的目标文件在仓库里找不到，跑起来必然失败。

保留代码作为历史参考，但**不再参与 `node --test scripts/tests/*.test.cjs`**（子目录不会被 glob 命中）。

| 文件 | 原目标 | 现状 |
|---|---|---|
| `live-catalog-transport.test.cjs` | `site-release/data/live-catalog.ts` | 对应实现已迁到 `02-前端多端/website/data/live-catalog.ts`，但该测试的模块加载器不支持 `@shared/*` 别名 |
| `site-api-proxy.test.cjs` | `site-release/app/api/client-api/route.ts` | 对应实现已迁到 `02-前端多端/website/app/api/client-api/route.ts` |
| `pwa-cache-privacy.test.cjs` | `web/public/sw.js` 与 `site-release/public/sw.js` 相互一致 | 现在只有一份 `website/public/sw.js`，断言前提消失 |

如需恢复覆盖，应按当前单仓路径重写，而不是简单改相对层级。
