# 项目目录与文档索引

项目使用一个 Git 仓库。网站位于仓库根目录，客户端和桌面端位于 clients/。

## 代码目录

| 路径 | 内容 |
| --- | --- |
| app/ | 网站页面和 API |
| components/ | 网站界面组件 |
| data/ | 网站路线、来源及共享数据 |
| public/ | 网站静态资源，部分客户端和路线目录文件由构建生成 |
| clients/app/ | uni-app 客户端、云函数和客户端测试 |
| clients/desktop/ | Tauri 桌面应用及系统桥接 |
| clients/shared/ | 多端共享类型、数据、地图和发布清单 |
| clients/scripts/ | 客户端数据处理、发布与检查脚本 |
| 产品代码/后端/db/、drizzle/ | 数据库结构和迁移 |
| 产品代码/后端/worker/ | Cloudflare Worker 入口 |
| build/ | Sites 构建插件 |
| scripts/ | 网站构建、资源校验和发布脚本 |
| tests/ | 网站回归测试 |
| 部署与发布/静态备用站/ | 静态备用站 |
| 产品代码/后端/examples/ | D1 数据库示例 |
| .github/ | CI 和手动候选构建工作流 |
| .openai/ | Sites 项目绑定 |
| 团队交接/仓库记录/ | 仓库迁移与审计记录 |
| 本地私有/ | 按需创建的本地私有资料目录，Git 忽略 |

框架配置、依赖清单和锁文件位于各自构建根目录。生成目录和依赖目录由 .gitignore 管理。

## 文档入口

- [开发与启动](../README.md)
- [贡献约定](../CONTRIBUTING.md)
- [客户端与桌面端](../clients/README.md)
- [客户端开发交接](../clients/docs/DEVELOPMENT_HANDOFF.md)
- [本地真机验收清单](真机本地验收清单.md)
- [发布与回滚手册](发布与回滚手册-v024.md)
- [数据许可核验](数据许可核验-v024.md)
- [历史客户端整合记录](history/client-integration.md)
- [历史 v027 版本说明](history/版本说明-v027.md)
- [迁移与审计资料](../团队交接/仓库记录/README.md)

带版本和日期的记录反映当时的状态。当前命令和目录以根目录 README 与实际配置为准。
