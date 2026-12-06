# EPR 五相阵列 · 轨道光能传输阵列

EPR 研究所 · 五相轨道光能阵列。程序化 Three.js 交互式光能传输装置：六瓣采集、相位调制、六相接收与结构拆解可视化。

- 在线预览：https://elysia9527-1.github.io/epr.array/
- 单文件离线版：`standalone/epr-array-standalone.html`（双击即开，无需服务器）

## 目录结构

```
index.html                      页面骨架（19 KB），引用 css/js
css/style.css                   样式表（59 KB），字体走 assets/fonts
js/app.js                       应用逻辑 + 内联打包的 Three.js（789 KB）
assets/fonts/font01~14.woff2/woff   14 个内嵌字体，从 CSS 里拆出
assets/img/texture01~06.jpg     6 张贴图（含 683 KB 的地球纹理），从 JS 里拆出
standalone/epr-array-standalone.html     原始单文件版（1.8 MB），留档 + 离线使用
```

## 本地运行

拆分版会从 `assets/` 读贴图，`file://` 下图片会污染 canvas 导致纹理报错，建议起个静态服务器：

```
python -m http.server 8765
# 然后访问 http://localhost:8765/
```

想直接双击打开，就用 `standalone/epr-array-standalone.html`。

## 交互

- 拖动旋转、滚轮缩放；点击部件或右上「结构档案」
- 底部 `12s 变形演示`、`形态锁定`、`拆解` 控制结构动画
- `?` 打开操作说明

