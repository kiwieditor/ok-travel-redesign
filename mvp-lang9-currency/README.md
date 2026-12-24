# MVP 阶段 — 9 语言选择器 + 货币切换（2026-12-23）

展示日期：12月31日（周四）

模板内建的第二阶段，WP 移植之前先在静态模板里做完（12 月 23 日 15:15 的决定：模板先行，WP 一次性批量移植）。

## 语言选择器

- Header 右侧的 中文/EN 切换按钮改成 9 语言下拉选择器：English、简体中文、繁體中文、日本語、한국어、Français、Deutsch、Español、Italiano。
- `i18n.js`：`en` + `zh-CN`（即原来的 `zh` 词典）已翻译，共 155 key；`zh-TW`、`ja`、`ko`、`fr`、`de`、`es`、`it` 是空词典，未翻译的先回落到英文显示，不编翻译。
- 旧的 localStorage 值 `zh` 仍能用，会映射到 `zh-CN`；`document.documentElement.lang` 按所选语言设置。
- `toggleLang()` 已删，`setLang(code)` 是唯一入口。

## 货币切换

- 语言选择器旁边的货币下拉选择器：USD、JPY、CNY、HKD、TWD、EUR、GBP、AUD、SGD、KRW，存在 localStorage（`okt_currency`，默认 USD）。
- 汇率：Frankfurter 免费接口 `https://api.frankfurter.app/latest?from=USD`，localStorage 缓存 24 小时；断网或 file:// 预览时用内置备用汇率表（近似值，仅 fallback）：USD 1、JPY 155、CNY 7.3、HKD 7.8、TWD 32、EUR 0.92、GBP 0.79、AUD 1.52、SGD 1.35、KRW 1400。
- 带 `data-price-usd="N"` 的元素按当前货币换算，取整到个位，符号固定为 $、¥、¥、HK$、NT$、€、£、A$、S$、₩（符号用自定表，不用 Intl 的货币样式，因为它在 en-US 下把 CNY 写成 CN¥）。
- "From" 前缀走 i18n：英文 "From"、简体中文 "起"（中文放价格后面，如 ¥2,920起），其他语言先回落英文。
- 演示价只在关西卡片上（WP 已有的真实演示价，占位，12 月 24 日真实产品到了就换）：Charter Day Trips from $400（WP 产品 37449 最低档）、Airport Transfers from $70（WP 产品 37434 最低档）。东京的卡和 Multi-Day Tours 卡仍是 "Price to be confirmed"，没编价格。

## 验证（实时 CDP，桌面 1280 + 手机 390）

- 默认 USD：关西 From $400 / From $70；JPY ¥62,000 / ¥10,850；CNY ¥2,920 / ¥511；EUR €368 / €64（备用汇率，Frankfurter 在沙箱里连不上）；刷新后货币选择还在；断网/file:// 下价格照常显示；无 JS 报错。
- 语言选择器仍正常：切 zh-CN 名字变 关西/东京，价格变 €368起；切 ja 回落英文 From €368。
- 手机 390 无横向溢出，Header 里 logo + 两个选择器放得下。
