# CZL 电梯展示网站

Vue 3 + Vite 静态网站，包含首页、项目案例、工程服务、WhatsApp 咨询和隐私条款。支持七种界面语言，首页十格漫画随语言切换。

## GitHub Pages

- 当前主站仓库：`chineelevatorexport/chineelevatorexport.github.io`（公开）。
- 当前主站网址：`https://chineelevatorexport.github.io/`。
- 原展示站点保留：`https://chenzile715-cloud.github.io/czl-elevator-site/`。
- 推送 `main` 分支后，由 `.github/workflows/pages.yml` 构建并发布。
- GitHub 仓库 Settings → Pages 的发布来源选择 GitHub Actions。
- 普通本地构建使用 `npm run build`，保留 Django 所需的静态路径。
- Pages 构建使用 `npm run build:pages`，输出 `frontend/dist-pages/`。
- `PAGES_BASE_PATH` 可指定站点子目录，默认 `/`；自动部署会读取 GitHub Pages 提供的站点路径。
- 首页、`cases/`、`services/`、`contact/`、`privacy/` 均生成独立 HTML 入口，支持直接访问和刷新。

## 咨询状态

此部署不运行 Django，不提供服务器咨询入库、邮件通知或管理后台。咨询页已开通 WhatsApp 表单：填写需求并阅读同意隐私说明后，打开指向 `+86 134 2551 2579` 的预填消息，客户仍需在 WhatsApp 内确认发送。网站不保存表单到业务数据库，也不显示虚假的发送成功或咨询编号。咨询区下方提供运营方号码和直接联系按钮。以后接入后台须另行配置服务器、跨域及会话策略。

## 本地源码和资料

公开仓库只发布前端源码、公开展示素材、部署配置及本文档。数据库、后台配置、密钥、私有文件、原始资料、备份和本地运行日志不上传。素材沿用原项目中的来源和授权说明。
