# Snoop 官网

[Snoop](https://github.com/Nerakolox/Snoop) 的多语言单页官网，提供 Windows、macOS 直连下载和新版桌面界面预览。

## 语言

默认跟随浏览器语言，按主语言匹配简体中文、英语、日语、韩语，未匹配时使用英语。导航栏可切换语言或恢复系统跟随，偏好保存在 `snoop-language` 中。链接参数 `?lang=zh`、`en`、`ja`、`ko` 优先于本地选择，例如 `/?lang=ja&view=ai#showcase`。词表位于 `src/i18n/`，各语言的截图按需加载。

## 开发

使用 Vite、React、TypeScript、原生 CSS 和 GSAP。

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

静态构建产物位于 `dist/`。页面默认采用系统主题，手动选择保存在 `snoop-theme`。开启系统的减少动态效果选项会禁用视差和角色动画。

## 下载

`src/lib/useRelease.ts` 从 `https://snoop.cn-nb1.rains3.com/latest.json` 读取平台清单，跳过空链接，优先使用平台版本号。页头和页尾共用一次请求。加载超时或缺少可用构建时，下载按钮指向 GitHub Releases。

## 素材

- 概览、时间线、键鼠输入、使用规律、AI 助手和隐私边界均截自新版 Snoop 开发版前端。截图窗口为 1280 × 860，像素密度为 2 倍，提供深浅两套 WebP。隔离环境模拟本地数据接口，AI 总开关开启，示例采用 T1 匿名统计和自然语言查询。未接入真实密钥或模型服务。
- 应用图标取自 Snoop 仓库 `docs/images/` 的公开示例，年度手账沿用同目录的独立封面。
- 在网址后加 `?view=ai#showcase` 可直接查看 AI 助手。省略 `view` 时默认展示今日概览。
- 首屏依据新版 `CatNote` 和 `SnoopCatFace` 绘制。隐私插画改编自 `PrivacyScene`。年度手账插画来自 `src/annual/window.svg`。
- 键盘演示裁自 `heatmap.webp` 及其深色版本。六个键位的坐标与次数对应截图中的按键排行。网站不采集用户输入。
- `public/display.woff2` 为 Noto Sans SC 的标题字形子集，许可见 `public/display-OFL.txt`。新增标题文字时可重新生成子集，未覆盖的字形使用系统中文字体。
