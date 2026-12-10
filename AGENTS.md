# 开发约定

- 唯一开发仓库为 hiking-earth/hiking-earth；唯一工作目录为当前仓库。
- 本地和远端仅保留 main。新建任何本地或远端分支（含工具或 worktree 间接创建）前，先说明用途、名称和基于哪个分支，并等待用户明确确认。
- 直接在本目录迭代，不创建第二份 clone、worktree、软件副本或按日期保存的应用本体。
- 网站项目在 02-前端多端/website/（app/、components/、data/、public/、next/vite 配置与 sites 构建插件）；仓库根只有 npm workspace 编排与文稿，客户端与桌面端在 02-前端多端/clients/；客户端构建始终读取本仓库 02-前端多端/clients/，禁止重新拉取 clients 独立副本。
- 依赖统一安装在仓库根的 node_modules（workspaces 提升），website 与 04 的 Worker 都从这里解析模块；不要在子目录另建 node_modules。
- 本机软件本体使用 02-前端多端/clients/desktop/src-tauri/target/release/bundle/macos/徒步地球.app，重新构建覆盖这个位置；不要复制到其他目录或另外生成 DMG。
- 文档按 01~12 编号目录归档：01 需求与架构、02 前端多端、03 API 网关索引、04 后端业务、05 中间件、06 存储层、07 AI 模型层、08 测试与安全、09 CI/CD 索引（.github/workflows 必须留在仓库根）、10 部署上架、11 监控运营、12 本地运行脚本。
- 保留 shared/releases/stable.json 的 ready=false，直到正式发布与验收有证据完成。
- 历史归档是开发资料，不能充当当前软件；未经明确授权，不把私有归档推入公开仓库。
- 修改后执行相应的 lint、类型检查、构建与已有回归测试；将未通过的检查如实记录。
