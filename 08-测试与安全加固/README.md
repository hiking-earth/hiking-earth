# 08-测试与安全加固

| 路径 | 内容 |
|---|---|
| `tests/` | 12 个 `node --test` 回归用例（结构断言、路径断言、渲染断言、发布清单） |

安全文档仍在仓库根：`SECURITY.md`。

全量运行（先构建再测试）：

```bash
npm test
```

CI 入口见 `09-容器化与CI-CD`（实际文件在 `.github/workflows/`）。
