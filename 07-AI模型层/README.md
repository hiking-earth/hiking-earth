# 07-AI 模型层（索引）

当前仓库无独立模型服务，只有浏览器侧推理：

| 能力 | 位置 |
|---|---|
| 装备识别（COCO-SSD / TFJS） | 仓库根 `components/GearPhotoScan.tsx`，依赖见 `package.json` 的 `@tensorflow/*` |
| 模型权重 | `public/` 下的静态资源（随客户端构建拷贝） |

新增模型代码建议落到本目录，并在 `package.json` 登记依赖。
