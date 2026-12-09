# 星笺 · 电子信封

一封从宇宙寄来的生日信：拆开火漆印，读一页信，最后让星尘替你说「生日快乐」。

这是一个可直接打开的静态网页项目，无需安装、无需联网、无需构建。双击 `index.html` 即可。

![封面](assets/preview-cover.jpg)

## 效果与交互

1. **宇宙封面**：Canvas 实时绘制的粒子土星、星环、星尘与流星。
2. **电子信封**：火漆印、折页、邮票、抬头的纸质细节；点击火漆印拆信，随后封面文字淡出，只留下被压暗的宇宙背景。
3. **无纸阅读**：不再出现信纸卡片，文字直接浮在星空背景上；马善政手写体，正文逐字浮现，像有人在星光里写信。
4. **粒子祝福**：点「收下这份祝福」后，星尘汇聚成「生日快乐」，背景星球缓缓退后。
5. **环境音乐**：第一次拆信时由 Web Audio 实时合成，不依赖音频文件；阅读层右上角可随时开关。
6. **内置定制**：右上角「定制」可实时改收信人、落款、标题、正文、主题和粒子文字，设置保存在本机浏览器；可以在代码里一键对收到贺卡的人隐藏这个入口。
7. **响应式**：桌面、平板、手机自适应；支持微信内打开、键盘操作与 `prefers-reduced-motion`。

![阅读层](assets/preview-letter.jpg)

![结尾](assets/preview-finale.jpg)

## 打开方式

- 直接双击 `index.html`；或双击 `打开贺卡.bat`。
- 手机上建议把整个 `电子信封` 文件夹上传到任意静态网站（GitHub Pages、Vercel、Netlify、自己的服务器），发 HTTPS 链接到微信打开。不要直接发送 HTML 文件，微信内置浏览器无法正确加载同目录的脚本与字体。
- 也可以拖进电脑浏览器窗口。
- 推荐 Chrome / Edge / Safari 的较新版本。

> 字体说明：通过 HTTP/HTTPS 链接打开时会加载项目内置的马善政手写体；直接双击本地文件时，浏览器会因安全策略拒绝本地字体，自动退回系统手写体（Windows 楷体 / iOS 翩翩体等）。Android 本地打开可能退回默认字体，发 HTTP 链接即可正常显示手写体。

> 音乐需要一次真实点击才能播放，这是浏览器的自动播放限制。拆信或点阅读层右上角「音乐」按钮即可开启。

## 改成你的版本

### 方式一：页面右上角「定制」

可以修改：

- 收信人、落款、信封抬头
- 首屏两行标题、开场白
- 信件标题、正文（空行分段）、结尾祝福、日期
- 结尾粒子文字与最后一句话
- 四套主题：星云紫、玫瑰金、午夜蓝、香槟金

点「应用到贺卡」后立即生效，并保存在当前浏览器。点「恢复默认」可回到初始文案。

### 方式二：编辑 `js/config.js`

适合改得更彻底。常用字段：

| 字段 | 说明 | 示例 |
| --- | --- | --- |
| `theme` | 主题 | `violet` / `rose` / `midnight` / `champagne` |
| `heroLine1` / `heroLine2` | 首屏两行大标题 | `把整个宇宙` / `装进一封信里` |
| `heroSubtitle` | 首屏副标题 | `有些祝福，要穿过亿万颗星星，才能抵达你。` |
| `envelopeTo` | 信封上的抬头 | `TO · 亲爱的你` |
| `letterRecipient` | 信件称呼，冒号会自动补 | `亲爱的你` |
| `letterTitle` | 信件大标题 | `生日快乐` |
| `letterParagraphs` | 正文数组，每一项一段 | `["第一段", "第二段"]` |
| `letterClosing` | 结尾祝福 | `愿你往后的每一天，都有星光落在肩上。` |
| `sender` | 落款 | `一个把星星数给你的人` |
| `date` | 日期 | `2026 · 生日` |
| `celebrationText` | 星尘汇聚出的文字 | `生日快乐` |
| `finalLine` | 结尾一句话 | `愿所有美好，都如期而至。` |
| `music` | 是否自动开启音乐 | `true` / `false` |
| `musicFile` | 自己的音乐文件路径；留空用内置环境音 | `assets/music.mp3` |
| `musicVolume` | 音乐音量，`0`–`1` | `0.55` |
| `particleDensity` | 粒子密度，`0.5`–`1.5` | `1.0` |
| `showCustomizer` | 是否让收信人看到「定制」入口 | `true` / `false` |

> **发给别人之前**，把 `showCustomizer` 改成 `false`。这个开关只认 `js/config.js`，不会被对方浏览器里的缓存或本地设置重新打开。此时首屏「定制」和结尾「写下我的版本」都会隐藏。

正文想分段，用空行隔开即可：

```js
letterParagraphs: [
  "第一段。",
  "第二段。",
  "第三段。"
]
```

### 如何添加自己的音乐

项目默认播放 Web Audio 实时合成的环境音；也可以直接换成你的 MP3：

1. 把音乐文件放进 `assets/`，例如 `assets/music.mp3`。
2. 打开 `js/config.js`，改成：

```js
music: true,
musicFile: "assets/music.mp3",
musicVolume: 0.55,
```

3. 刷新页面，点一下火漆印或右上角「音乐」按钮即可播放。

说明：

- 推荐 MP3 格式，微信/iOS/Android 兼容性最好；`.m4a` 也可以。
- 音乐会在点击后播放，这是浏览器对自动播放的限制。
- `musicFile` 留空就会继续使用内置环境音。
- 手机上建议文件小于 5MB，避免微信首次打开等待太久。
- 如果是网上找到的歌曲，请先确认你拥有使用和分享它的权利，不要直接热链音乐平台地址。

## 文件结构

```
电子信封/
├─ index.html                 页面入口
├─ 打开贺卡.bat               双击用默认浏览器打开
├─ css/
│  ├─ style.css               全部视觉样式
│  └─ font.css                手写体声明（HTTP/HTTPS 下加载）
├─ js/
│  ├─ config.js               文案与主题配置
│  └─ app.js                  信封、星球、音乐、交互、定制面板
├─ vendor/
│  ├─ particle-bubbles.global.js   粒子文字引擎（MIT，已二次修改）
│  └─ LICENSE.particle-bubbles.txt
├─ assets/
│  ├─ fonts/
│  │  ├─ MaShanZheng-Regular.woff2  马善政手写体（OFL）
│  │  └─ OFL.txt
│  ├─ grain.png               星尘噪点
│  └─ preview-*.jpg           预览图
└─ README.md
```

## 关于实现与开源项目

灵感来自抖音原视频：[浪漫代码 / 宇宙粒子祝福](https://v.douyin.com/fP8T9W7ReT4/)。

这个项目不是从零手搓粒子引擎，而是在 GitHub 现成项目基础上做的二次创作：

- **[Roy-Jin/particle-bubbles](https://github.com/Roy-Jin/particle-bubbles)**（MIT）：本项目 `vendor/particle-bubbles.global.js` 的来源。粒子文字的按形状采样、任务队列和运动逻辑来自它。
  为这个贺卡做了这些修改：提高采样密度、缩小粒子半径、加入位置/大小/透明度扰动以消除点阵感、加快汇聚、补充 `destroy()` 生命周期以便「再看一遍」时彻底停止旧渲染循环。
- **[VignaChu/particle-cake](https://github.com/VignaChu/particle-cake)**（MIT）：调研阶段参考了它的 Three.js 粒子状态机与生日祝福思路，最终没有直接引入 Three.js，而是用 Canvas 2D 重写了更轻量的星球与星环层。
- **[theringsofsaturn/the-rings-of-saturn-particles-threejs](https://github.com/theringsofsaturn/the-rings-of-saturn-particles-threejs)**：星环场景的构图与「粒子土星」视觉参考。
- **马善政手写体 / Ma Shan Zheng**：SIL Open Font License 1.1，字体文件与许可证在 `assets/fonts/`。用于页面标题、正文和粒子文字的手写质感。

抖音原视频里展示了多套模板；这里提取了最有记忆点的「宇宙 + 粒子 + 祝福」意象，做成了一封完整的电子信封，而不是逐帧复刻。

`vendor/particle-bubbles.global.js` 的 MIT 许可证保留在 `vendor/LICENSE.particle-bubbles.txt`。其余页面代码和文案可自由修改用于个人祝福。

## 兼容性与性能

- 使用 Canvas 2D，无需 WebGL，轻薄本和手机也能运行。
- 默认约 7000 个星球粒子 + 2400 个星环粒子，手机自动降级；如觉得卡顿，把 `particleDensity` 调到 `0.7`。
- 结尾粒子文字在 `finale` 模式下会自动降低背景星球细节，把性能留给文字动画。
- 音乐是实时合成的环境音，不是外部音频文件，因此项目可以完全离线运行。
- 字体文件约 3.2 MB；通过链接打开时使用 `font-display: swap`，先显示系统手写体，字体就绪后自动替换，不阻塞页面。
- 微信内打开时使用 `100vh` 兜底、安全区适配和触摸滚动，阅读层可正常上下滑动。
- 所有内容都只在本机浏览器中运行，不会上传任何数据。
