# 05-中间件与通信（索引）

本仓库没有独立中间件进程，相关能力分布如下：

| 能力 | 位置 |
|---|---|
| 客户端同源中转 | 根 `app/api/client-api/route.ts` + `data/gateway-relay.ts`（由 `clients/shared/network/gateway-relay.ts` 生成） |
| 目录聚合代理 | 根 `app/api/catalog/`、`data/live-catalog.ts` |
| 地形与瓦片 | 根 `app/api/terrain/`、`clients/scripts/build-terrain-region.py` |

校验：`08-测试与安全加固/tests/gateway-relay-config.test.mjs`、`catalog-proxy-diagnostics.test.mjs`。
