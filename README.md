# 徒步地球 Hiking Earth

一个以可旋转 3D 卫星地球为入口的徒步路线发现与行前决策网页。它聚合路线档案、季节与地形观察、风险提示、装备建议和本地优先的约伴/足迹原型；包含人工维护的中国种子路线，并持续从 OSM、美国国家森林和香港 AFCD 来源加载发现档案。

> 当前为公开候选版，不是导航工具，也不构成通行许可或安全建议。出发前请以属地管理方、景区和气象部门的最新公告为准。

## 在线体验

- 主站（Cloudflare Workers）：[hiking-earth.hiking-earth.workers.dev](https://hiking-earth.hiking-earth.workers.dev/)
- 备用站（ChatGPT Sites）：[hiking-earth.nanyu20050927.chatgpt.site](https://hiking-earth.nanyu20050927.chatgpt.site/)
- 源码仓库：[hiking-earth/hiking-earth](https://github.com/hiking-earth/hiking-earth)

中国大陆正式入口仍在准备中：需完成自有域名、备案与国内地图资源替换后再对外提供。

## 已实现

- 完整 3D 卫星地球、路线锚点、路线详情与地图聚焦。
- 路线状态、季节、负重、夜宿、路面与关键词筛选。
- 人工维护的中国种子档案，以及在线/API和静态快照提供的 OSM、美国国家森林与香港官方路线发现目录；自动发现不等于开放核验，未获授权或待核验的路线不会显示为可导航轨迹。
- 近景按需开启立体地形和 NASA 季相影像，避免首屏不必要的地图加载。
- 装备建议、天气读取降级提示、风险提醒、PWA 离线壳与移动端安全区适配。
- 本地优先的推荐、约伴、留言、日记足迹与管理台原型。
- 数据来源、隐私、条款、发布状态和健康检查页面。

## 技术栈

- React 19、TypeScript、Vinext/Vite
- MapLibre GL JS（3D 地球与地图交互）
- Cloudflare Workers（海外运行时与 API）
- Drizzle ORM（数据层预留）

## 本地开发

项目在同一个工作目录的 `main` 上迭代。网站、客户端和发布配置随同一提交版本化。
本地和 CI 使用 Node.js 22，版本见 [`.nvmrc`](.nvmrc)。使用 nvm 时可先运行 `nvm install && nvm use`。

```bash
npm run setup          # 安装网站、客户端与桌面工具依赖
npm run dev            # 网站
npm run dev:client     # 共享 H5 客户端
npm run dev:desktop    # 桌面开发
npm run build:desktop  # 覆盖同一位置的本机候选 .app，不生成其他平台包
```

网站默认地址为 `http://localhost:8080/`。macOS 本机候选 App 固定输出到 `02-前端多端/clients/desktop/src-tauri/target/release/bundle/macos/徒步地球.app`。开发、安装和验收记录见 [仓库整合与开发准备](01-需求与架构设计/项目文档/仓库整合与开发准备-2026-11-13.md)。

```bash
npm run lint
npm run check:client
npm test
```

`npm test` 先构建生产网站，再运行网站回归测试。GitHub Actions 还会检查客户端类型并构建 H5 和微信小程序。

## 发布流程

Cloudflare Workers 是主站运行环境。候选版通过检查后手动部署主站，配置位于构建产物 `dist/server/wrangler.json`。GitHub Pages 静态备用站有独立的手动工作流。

```bash
npm run build
cd dist/server
npx wrangler deploy --config wrangler.json
```

## 数据与使用边界

网页默认矢量底图使用 OpenFreeMap/OpenMapTiles 和 OpenStreetMap 数据；用户主动切换时可查看 NASA 历史季相影像，地形使用 Mapzen/AWS 开放高程资料。Esri World Imagery 已从默认地图移除。各来源、署名和当前可用范围见：[数据来源页](https://hiking-earth.hiking-earth.workers.dev/sources)。

路线开放状态、预约、天气和高风险信息必须由用户在出发前向官方再次核实。未完成授权或核验的数据不得作为导航、救援、商业运营或安全决策依据。

## 贡献与安全

- 贡献流程见 [CONTRIBUTING.md](CONTRIBUTING.md)
- 安全问题请按 [SECURITY.md](SECURITY.md) 所述方式报告，不要公开提交漏洞细节。
- 仓库已包含 [MIT 许可证](LICENSE)。第三方数据和素材的使用条件见各自的来源与许可记录。

## 项目结构

```text
01-需求与架构设计/    项目文档/ + 团队交接/仓库记录/
02-前端多端/          clients/app（H5）、clients/desktop（Tauri）、clients/shared
03-API网关/           索引：代码在 app/api/
04-后端业务与Agent服务/ 后端/（Worker、Drizzle 表结构、迁移、D1 示例）
05-中间件与通信/       索引：同源中转与目录代理
06-存储层/            索引：data/ 与 04 的 db/drizzle
07-AI模型层/          索引：浏览器侧 TFJS 装备识别
08-测试与安全加固/    tests/（12 个回归用例）
09-容器化与CI-CD/     索引：.github/workflows/ 必须留在仓库根
10-部署上架/          部署与发布/ + build/（Sites 构建插件）
11-监控运营与迭代/     索引：健康检查与发布回滚文档
12-本地运行/          scripts/（构建、校验与发布脚本）
app/                  页面与 Cloudflare 兼容 API（vinext 要求位于根目录）
components/           功能中心与界面组件
data/                 路线、来源和探索数据
public/               网站公开静态资源
.openai/              Sites 项目绑定
.github/workflows/    CI、候选构建与静态备用站工作流
```

客户端入口见 [客户端 README](02-前端多端/clients/README.md)。本地私有配置和临时资料可放在 Git 忽略的 `local-private/` 中。

## 项目状态

目前仍保留发布闸门：路线逐条核验、图片权利台账、天气正式凭据、法律联系信息，以及跨端实机验收完成前，不应把本项目宣传为正式的徒步导航或实时开放状态服务。

项目目录和文档入口见 [目录索引](01-需求与架构设计/项目文档/README.md)。
