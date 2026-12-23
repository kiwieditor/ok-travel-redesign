# OK Travel 网站改版 (Website Redesign)

OK Travel 官网改版的模板存档。每个版本一个文件夹，里面是当时完整的模板源码（4 个页面 + 样式 + 脚本）；图片放在共用的 `assets/images/` 里。直接打开就能看，也可以通过 GitHub Pages 在线看。

Each version lives in its own folder with the template source (4 pages + styles + scripts); images are shared under `assets/images/`. Open `index.html` to view, or browse via GitHub Pages.

## 版本 Versions

| 版本 | 日期 | 内容 |
| --- | --- | --- |
| [v1-first-templates](v1-first-templates/) | 2026-12-17 | 第一版模板：单张 Hero（日本）+ 介绍 + 信任大图区 + 8 张地区大卡 + 目的地条 + 攻略推荐 + 首页询价表单；旧展示站口径（Viator/Klook，不直接收款） |
| [v2-region-version](v2-region-version/) | 2026-12-17 晚 | 8 个地区版：首页与 v1 相同；路线页改成 8 个地区结构 |
| [v3-japan-hero-direct-booking](v3-japan-hero-direct-booking/) | 2026-12-18 00:34 | 日本全景 Hero + 直接预订：3 张轮换 Hero（第 1 张日本，第 2、3 张待定），文案改成站内直接预订、Stripe 信用卡支付 |
| [v4-trimmed-homepage](v4-trimmed-homepage/) | 2026-12-18 17:25 | 首页精简版：只做介绍——3 张轮换 Hero + 介绍 + "我们做什么"紧凑条 + 4 张紧凑地区小卡（关西、关东、北海道、九州·冲绳） |
| [v5-japan-map](v5-japan-map/) | 2026-12-18 17:33 | 日本地图版：地区版块改成可点的 SVG 日本地图，移到"我们做什么"上面 |
| [v6-compact-map](v6-compact-map/) | 2026-12-18 21:44 | 地图改小版：地图改紧凑，地区名直接标在图上；吸顶导航栏改成完全不透明 |
| [v7-zoom-panel](v7-zoom-panel/) | 2026-12-19 00:32 | 缩放面板版：点一个地区，右边面板的地图放大到该地区，出现它的 3 条路线；标签与面板内容写进 HTML，禁 JS 也能显示 |
| [v8-zoom-showcase](v8-zoom-showcase/) | 2026-12-19 01:17 | 动画展示版：点地区，主地图放大到该地区再缩回全日本，右边面板弹出，展示该地区 4 个著名景点 + 3 条路线；关西配金阁寺图 |
| [v9-zoom-hold-stagger](v9-zoom-hold-stagger/) | 2026-12-19 01:37 | 放大停住 + 分组淡入版：点地区，地图放大到该地区就停住；面板 4 组按箭头方向依次淡入滑入（上两组从右、第 3 组从左、第 4 组从右） |
| [v10-panel-hidden](v10-panel-hidden/) | 2026-12-19 01:54 |
| [mvp-split-map](mvp-split-map/) | 2026-12-23 12:48 | MVP 第一段：二分地图版——首页 8 地区全图换成关西 / 东京两块放大地图卡片（照片 + 地图 + 名字 + 目的地），routes 页只留东京 + 关西；12:58 地图加深版不属于本段（见文件夹内 README 补记） |
| [mvp-diagonal](mvp-diagonal/) | 2026-12-23 13:04 | MVP 第二段（当前）：一个版面斜切，左关西照片、右东京照片，地图拿掉；首页顺序介绍 → 斜切版面 → 信任条 → What we do；主题 v1.1.4 已装未激活 |
 面板默认隐藏版（最新）：全图时只有地图（居中加宽），选了地区面板才出现；回全图则面板再隐藏 |

## 关于v1–v4

v1–v4 的原始文件在改版时被原地覆盖了，磁盘上没有 surviving 的副本。这四个版本是**根据当时的记录重建的**，不是原始文件：v4、v3 保真度高（结构和文案都有逐字记录）；v1/v2 是近似还原——首页结构和展示站文案有记录，但目的地条的内容、攻略链接（当时模板批次里没有 guides.html，链接指向 #）、信任大图区的排版等细节是按 12 月 13 日旧演示站和现有文件合理还原的。路线页 / 关于页 / 联系页在 v2–v6 没有动过，四个复原版里直接用的是现存文件（v1 的路线页是近似的）。重建脚本在本地存档 `oktravel-rebuild/reconstruct_v1_v4.py`。
