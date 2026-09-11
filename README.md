# Snoop 官网

[Snoop](https://github.com/Nerakolox/Snoop)（本地键鼠活动记录桌面工具）的对外单页站点，主要目的是给大陆用户提供比 GitHub Releases 更快的下载入口。

## 技术栈

- Vite + React 19 + TypeScript
- 无 UI/CSS 框架、无路由、无状态库
- CSS 用原生变量做深浅双轨，跟随系统 `prefers-color-scheme`
- 设计 token 对齐主 App `src/styles/tokens.css`

## 开发

```bash
npm install
npm run dev       # 本地开发
npm run build     # 产物在 dist/
npm run preview   # 预览打包结果
```


## 页面动态数据

- 版本号、Windows 安装包文件名 从 `https://snoop.cn-nb1.rains3.com/latest.json` 拉取
- `fetch` 使用 `cache: 'no-store'`，避免 CDN 缓存导致展示旧版本
- 下载链接是 `ASSET_BASE + platforms['windows-x86_64'].url` 拼出的绝对路径
- 拉取失败时主按钮变灰，副链接引导至 GitHub Releases 手动下载
