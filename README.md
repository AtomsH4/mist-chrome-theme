# Mist Chrome Theme

柔和蓝紫渐变、玻璃质感搜索框与稀疏星点的新标签页主题。

## 安装

1. 打开 Chrome 的 `chrome://extensions`，启用开发者模式。
2. 点击「加载已解压的扩展程序」，选择 `browser`（浅色）或 `browser-dark`（深色）。
3. 再次加载，选择 `new-tab`。
4. 打开新标签页查看效果。

Chrome 同时只启用一个原生主题。新标签页默认跟随系统深浅色设置，也可点击右上角手动切换。安装新标签页扩展可能替换已有的新标签页扩展。

## 功能

- 深浅色浏览器配色及新标签页
- 玻璃质感搜索框和 GitHub 快捷入口
- 深色背景带稀疏星点
- 搜索提交后由 Google 处理查询
- 扩展不申请额外权限

## 开发

使用 Node.js 运行以下命令。

```sh
npm ci
npm run build
npx playwright install chromium
npm test
```

浏览器配色位于各主题的 `manifest.json`，新标签页样式位于 `new-tab/style.css`。
