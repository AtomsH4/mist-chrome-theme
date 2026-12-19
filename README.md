# AtomsH Chrome 主题

基于主页的深靛色签名、浅青紫渐变和圆角玻璃搜索框。

## 安装

1. 打开 Chrome 的 `chrome://extensions`，启用「开发者模式」。
2. 点击「加载已解压的扩展程序」，选择本目录下的 `browser` 文件夹。
3. 再次加载，选择 `new-tab` 文件夹。
4. 打开新标签页即可查看效果。

深色原生主题可加载 `browser-dark`，名称为 AtomsH · Midnight。Chrome 同时只启用一个原生主题，切换回浅色时重新加载 `browser`。新标签页默认跟随系统深浅色设置，也可点击右上角的太阳或月亮按钮手动切换。

Chrome 的原生主题不包含 HTML 或脚本，因此浏览器配色和新标签页分别安装。两个文件夹各自包含 `manifest.json`。安装新标签页扩展可能替换已有的新标签页扩展。卸载时在扩展管理页移除对应项目。

## 外观与行为

- 新标签页默认使用浅雾白背景，边缘保留淡青、淡紫和微粉光晕。
- 系统深色模式下，新标签页自动使用深色配色。浏览器原生主题保持浅色。
- 搜索框通过 Google 搜索，提交时才将查询发送到 Google。
- 扩展不申请额外权限。Chrome 决定原生标签栏的具体形状。

## 维护

修改主页签名后，在项目根目录运行 `node build.mjs` 重新生成签名、图标与主题背景。配色和布局分别位于 `browser/manifest.json` 与 `new-tab/style.css`。

运行 `node test.mjs` 可使用 Playwright Chromium 验证两个扩展能够加载，并检查签名、搜索框与深浅色模式。需要安装项目依赖和 Playwright Chromium。

发布版的新标签页仅保留 GitHub 快捷入口。

签名字形基于 Allura，许可证见 `new-tab/OFL.txt`。
