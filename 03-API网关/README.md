# 03-API 网关（索引）

代码位置：仓库根 `app/api/`（Next 风格路由，必须与根配置同级）。

| 路由 | 用途 |
|---|---|
| `api/catalog/` | 路线目录聚合与搜索代理 |
| `api/client-api/` | 客户端同源中转（`/api/client-api`） |
| `api/terrain/` | 地形高程服务 |
| `api/weather/` | 天气代理与降级 |
| `api/health/` | 健康检查 |

相关测试：`08-测试与安全加固/tests/weather-proxy-compat.test.mjs`、`catalog-proxy-diagnostics.test.mjs`、`gateway-relay-config.test.mjs`。
