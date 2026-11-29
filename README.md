# Via 美化大全套

整页主页网址：**https://yiming918.github.io/via-home/**

这个仓库放全套的东西。下面写清每一件**填到 Via 的哪里、哪个文件放哪**，照着做就行。

---

## ① 整页主页 —— 只填 1 个地方

- 文件：仓库根目录的 `index.html`（不用下载，网址就是它）
- 填哪：Via 菜单 → **设置 → 通用 → 主页 → 选「网页」** → 填这个网址：

```
https://yiming918.github.io/via-home/
```

- 成功标志：回到主页，看到大时钟（带秒）、今日进度条、8 个搜索引擎按钮、4 个固定格子（GitHub / YouTube / 哔哩哔哩 / 小红书），下面还有「我的书签」可以自己加。
- 说明：本地文件那条路（file://）在这台手机上被安卓拦了（ERR_ACCESS_DENIED），所以走网址版，效果一样。

## ② 网页脚本 —— 4 个，不用填，在 Via 里打开链接点「安装」

- 管理位置：Via **设置 → 脚本**（能开/关、能删）
- 装法：在 Via 地址栏打开下面任意一个链接 → 弹出安装 → 确认。已经装过的打开新版链接就是「更新」。

| 脚本 | 干什么 | 在 Via 里打开这个链接装 |
|---|---|---|
| Via 美化全套 v2.2.1（主脚本） | 全站暗色科技风 + 点击波纹飘字 + 星星拖尾 + 樱花 + 页面样式美化（**护眼已去掉**） | https://yiming918.github.io/via-home/scripts/via-tech-style.user.js |
| Via 看板娘 | 网页右下角 Live2D 看板娘（模型联网加载） | https://yiming918.github.io/via-home/scripts/via-kanban.user.js |
| Via 搜索卡片美化 | 百度 / 必应 / 谷歌搜索结果变成圆角卡片 | https://yiming918.github.io/via-home/scripts/via-search-card.user.js |
| Via Greasyfork 美化 | Greasyfork 网站列表卡片化 | https://yiming918.github.io/via-home/scripts/via-greasyfork-style.user.js |

- 每个脚本文件开头几行是开关（`true` 开 / `false` 关），比如主脚本里 DARK_TECH 是暗色、SAKURA 是樱花，不想要哪个把对应那行改成 false 再重装。
- 备用链接（上面打不开时用）：把链接里的 `https://yiming918.github.io/via-home/` 换成 `https://raw.githubusercontent.com/YiMing918/via-home/main/`，后面路径不变。

## ③ Logo 代码 —— 备用（主页切回「默认」时才用得上）

- 文件：仓库里的 `logo-code.html`
- 填哪：Via **设置 → 定制 → Logo → HTML 代码** → 把 `logo-code.html` 的内容整段粘进去
- 内容：随机诗句 + 渐变大时钟（带秒）+ 问候日期 + 今日进度条
- 注意：现在用的是整页主页（第 ① 项），这个 Logo 不显示，留着备用就行。粘贴时内容偏长，手机剪贴板可能截断——粘完检查一下末尾在不在，或者分两段粘。

## ④ 壁纸 —— 备用（默认主页模式下换背景用）

- 文件：仓库里的 `wallpaper.webp`（电路隧道，1152×2048）
- 放哪：先下载到手机，再到 Via **设置 → 定制 → 背景** 选这张图

## ⑤ 收藏格子样式 —— 默认主页模式下，在「定制 → 收藏」里这样设

- 宽度：46px
- 圆角：100%（圆形）
- 图标样式：图标优先
- 图标色彩：透明（选「多彩」是糖果色，不好看）

## ⑥ Via 自带搜索打不开（Access Denied）怎么办

不是设置坏了，是当前 VPN 节点的 IP 被必应的线路拦了。两个办法：换一个 VPN 节点；或者 Via **设置 → 通用 → 搜索** 里把默认搜索引擎临时换成百度。

---

## 文件清单（仓库里每个文件是干什么的）

| 文件 | 用途 | 去向 |
|---|---|---|
| `index.html` | 整页主页本体 | 不用动，网址就是它 |
| `scripts/via-tech-style.user.js` | 主脚本（美化全套 v2.2.1，无护眼） | 在 Via 里打开链接安装 |
| `scripts/via-kanban.user.js` | 看板娘 | 同上 |
| `scripts/via-search-card.user.js` | 搜索卡片美化 | 同上 |
| `scripts/via-greasyfork-style.user.js` | Greasyfork 美化 | 同上 |
| `logo-code.html` | Logo 区展示代码（备用） | 粘到 定制 → Logo → HTML 代码 |
| `wallpaper.webp` | 主页壁纸（备用） | 下载后在 定制 → 背景 里选 |
| `README.md` | 本说明 | —— |

---

## ⑦ 苹果（iPhone）怎么用

iPhone 上没有 Via 浏览器，走 Safari 这条路：

**脚本（4 个都能用，文件还是仓库里这批）**
1. App Store 装免费 App「Userscripts」
2. iPhone 设置 → Safari → 扩展 → 把 Userscripts 打开
3. 用 Safari 打开第 ② 项里的脚本链接，点安装即可（管理和开关在 Userscripts App 里）

**整页主页**
- Safari 不能把主页设成自定义网址，替代法：Safari 打开 https://yiming918.github.io/via-home/ → 点分享按钮 → 「添加到主屏幕」。桌面上会出现一个图标，点开就是主页，效果一样。
- 主页上的「我的书签」在 iPhone 上是单独一份（存在 iPhone 的 Safari 里），跟安卓那台不互通，两台各加各的。

**用不上的**：第 ③④⑤ 项（Logo 代码、壁纸、收藏样式）是安卓 Via 专属设置，iPhone 没有。
