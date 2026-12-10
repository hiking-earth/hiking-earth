# 项目目录与文档索引

项目使用一个 Git 仓库，按 01~12 编号模块组织；网站本体在 02-前端多端/website，仓库根只保留 npm workspace 编排与文稿。

## 代码目录

| 路径 | 内容 |
| --- | --- |
| 02-前端多端/website/app/ | 网站页面和 API |
| 02-前端多端/website/components/ | 网站界面组件 |
| 02-前端多端/website/data/ | 网站路线、来源及共享数据 |
| 02-前端多端/website/public/ | 网站静态资源，部分客户端和路线目录文件由构建生成 |
| 02-前端多端/clients/app/ | uni-app 客户端、云函数和客户端测试 |
| 02-前端多端/clients/desktop/ | Tauri 桌面应用及系统桥接 |
| 02-前端多端/clients/shared/ | 多端共享类型、数据、地图和发布清单 |
| 02-前端多端/clients/scripts/ | 客户端数据处理、发布与检查脚本 |
| 04-后端业务与Agent服务/后端/db/、drizzle/ | 数据库结构和迁移 |
| 04-后端业务与Agent服务/后端/worker/ | Cloudflare Worker 入口（被 website/vite.config.ts 引用） |
| 04-后端业务与Agent服务/后端/examples/ | D1 数据库示例 |
| 02-前端多端/website/build/ | Sites 构建插件 |
| 12-本地运行/scripts/ | 网站构建、资源校验和发布脚本 |
| 08-测试与安全加固/tests/ | 网站回归测试 |
| 10-部署上架/部署与发布/静态备用站/ | 静态备用站 |
| .github/ | CI 和手动候选构建工作流（GitHub 只识别仓库根） |
| .openai/ | Sites 项目绑定 |
| 01-需求与架构设计/团队交接/仓库记录/ | 仓库迁移与审计记录 |
| 本地私有/ | 按需创建的本地私有资料目录，Git 忽略 |

框架配置、依赖清单和锁文件位于各自构建根目录。生成目录和依赖目录由 .gitignore 管理。

## 文档入口

- [开发与启动](../../README.md)
- [贡献约定](../../CONTRIBUTING.md)
- [开发约定](../../AGENTS.md)
- [模块总览](../README.md)
- [客户端与桌面端](../../02-前端多端/clients/README.md)
- [客户端开发交接](../../02-前端多端/clients/docs/DEVELOPMENT_HANDOFF.md)
- [本地真机验收清单](真机本地验收清单.md)
- [发布与回滚手册](发布与回滚手册-v024.md)
- [数据许可核验](数据许可核验-v024.md)
- [历史客户端整合记录](history/client-integration.md)
- [历史 v027 版本说明](history/版本说明-v027.md)
- [迁移与审计资料](../团队交接/仓库记录/README.md)

带版本和日期的记录反映当时的状态，其中提到的旧路径（clients/、产品代码/、tests/、scripts/、项目文档/、部署与发布/）已按 2026-12-10 的目录重组迁移，如需操作以根目录 README 与实际配置为准。
