# MVP Jan 11 — 斜切版面（diagonal split panel）

展示日期：12月24日（周四）

1 月 11 号 MVP 的第二段：首页地区版块改成一个版面斜着切开，左边
关西的照片、右边东京的照片，地图拿掉。routes 页只留东京 + 关西
两个地区。8 地区的数据和旧地图 CSS/JS 都留着（`mvp-split-map/`
快照里有二分地图版，v10 里有 8 地区全图），之后恢复全图时用。

- 一个版面、一条斜线：左关西（kyoto.webp 金阁寺）、右东京
  （tokyo.webp 浅草雷门），斜线左上 64% → 左下 40%。手机上
  下叠放，不斜切。
- 名字压在照片上当封面标题（44px → 斜切版 48px 白色衬线字，
  带暗角）：Kansai / Tokyo，中文切过去是关西 / 东京。
- 首页顺序：介绍文案 → 斜切版面 → Licensed operator 信任条 →
  What we do（13:04 按他要求把版面和信任条对换了位置）。
- routes 页只剩 Tokyo / Kansai 两个区块；主题里之前缺的
  What we do 服务区也补上了。
- 验证：真实时间 CDP（桌面 1280 + 手机 390，点卡片跳
  routes.html#tokyo / #kansai）+ 浏览器实装验证。
- 主题同步：ok-travel v1.1.4（装上未激活，Woodmart 仍是启用主题；
  v1.1.3 曾有一版样式丢失导致斜切不显示，已在 v1.1.4 修好重装
  并验过）。WP 站内新建了 Routes（ID 37474）、About（37477）、
  Contact（37479）三个空页面，live 站仍是 Woodmart 旧站，未变。
