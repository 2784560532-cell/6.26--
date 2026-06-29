# 小脑府设计团队作品集

基于 React + Vite 的团队作品集基础工程，包含首页五大模块、项目详情路由、响应式布局与本地占位素材。

## 本地运行

```bash
npm install
npm run dev
```

浏览器访问 `http://localhost:5173`。

## 内容替换

- 集中文案与项目数据：`src/data/siteData.js`
- 图片占位资源：`public/images`
- 首屏背景视频：`public/media/hero-motion.mp4`
- 全局视觉样式：`src/styles.css`

新增项目时，复制 `projects` 数组中的一项并替换 `slug`、标题、标签和图片即可自动生成作品卡及详情路由。

## 构建

```bash
npm run build
npm run preview
```

首屏演示视频来自 MDN Web Docs 的 CC0 示例素材，仅作为待替换占位内容。
