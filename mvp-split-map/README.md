# MVP Jan 11 — 二分地图版（split map）

展示日期：12月31日（周四）

1 月 11 号 MVP 的第一段：首页 8 地区全图换成关西 / 东京二分地图，
routes 页只留东京 + 关西两个地区（东京区块已改名，不再叫 Kanto）。
8 地区的数据和旧地图 CSS/JS 都留着，之后恢复全图时用。

- 关西 viewBox: 161.9 394.8 82.2 105.9（滋贺、京都、大阪、兵庫、奈良、和歌山；三重 JP-24 在原数据里标 kansai，按 2 府 4 县清单排除了）
- 东京（关东）viewBox: 294.3 339.9 90.9 102.1（茨城、栃木、群马、埼玉、千葉、東京、神奈川；伊豆诸岛碎片不计入包围盒）
- 新增 i18n 键（EN + ZH）：reg_mvp_p、reg_tokyo、reg_tokyo_d
- 新图：images/tokyo.webp、fuji.webp、kamakura.webp（AI 生成，1600×900）
- 验证：真实时间 CDP，桌面 1280 + 手机 390，两块地图无重叠、文字能读；点卡片跳 routes.html#tokyo / #kansai；中文切换正常。
- 主题同步：ok-travel v1.1.0（front-page.php / style.css / assets/js/i18n.js / page-routes.php）。

## 补记（2026-12-23 13:55 JST）
- 13:04 斜切 + 版面换位那次改动误把本快照的 index.html / styles.css
  覆盖成了斜切版（mtime 04:04 UTC），routes.html / about.html /
  contact.html / i18n.js 未动，仍是 12:48 原件。
- index.html / styles.css 已按 12:46 建造报告 + v10 的 SVG 原数据
  重建回 12:48 状态：二分卡片（照片 + 放大 SVG + 名字 + 目的地 +
  View routes）、关西 viewBox 161.9 394.8 82.2 105.9、关东
  294.3 339.9 90.9 102.1、地图区 240px、12:48 的浅填充
  （关西 #c3d8c6 / 关东 #dce7db，加深版是 12:58 才做的，不属于本段）。
  多碎片县（淡路岛等）按原数据全部保留，viewBox 外的碎片由 SVG
  自身裁剪。重建后经真实时间 CDP 验证：桌面 1280 两卡并排无溢出、
  手机 390 上下叠放、点卡片跳 routes.html#kansai / #tokyo、
  地图形状与照片均正常。唯一与原件可能有出入的是 CSS 类名等
  细节写法，渲染效果与 12:46 报告一致。
