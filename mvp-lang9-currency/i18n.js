/* OK Travel — rebuild templates i18n + site JS.
   EN default, 9-language selector in the header, persisted.
   NOTE: product content is intentionally blank in this batch.
   No route names, prices or details are invented here — every card
   is a placeholder until real product content is supplied. */
const CATS = [
  { id: 'charter', img: 'images/kyoto.webp' },
  { id: 'airport', img: 'images/kix-osaka.webp' },
  { id: 'point', img: 'images/osaka.webp' },
  { id: 'multi', img: 'images/amanohashidate.webp' },
  { id: 'companion', img: 'images/nara.webp' },
  { id: 'special', img: 'images/usj.webp' }
];
/* Japan's 8 standard regions — primary browse structure.
   Images are placeholders; region cards link to routes.html#<slug>. */
const REGIONS = [
  { id: 'hokkaido', img: 'images/amanohashidate.webp' },
  { id: 'tohoku', img: 'images/kix-kyoto.webp' },
  { id: 'kanto', img: 'images/osaka.webp' },
  { id: 'chubu', img: 'images/nara.webp' },
  { id: 'kansai', img: 'images/kyoto.webp' },
  { id: 'chugoku', img: 'images/usj.webp' },
  { id: 'shikoku', img: 'images/kix-osaka.webp' },
  { id: 'kyushu', img: 'images/alphard.webp' }
];

const I18N = {
  en: {
    nav_routes: 'Routes', nav_about: 'About', nav_contact: 'Enquire',
    hero_h: 'Japan, at your own pace.',
    hero_p: 'Private car charter with a local driver across Japan, from Hokkaido to Okinawa. No rushing, no crowds — your day, your route.',
    hero_cta1: 'View routes', hero_cta2: 'Plan my trip',
    hero2_kicker: 'OKINAWA · SEASONAL ESCAPE', hero2_h: 'The first sakura season in Japan.', hero2_p: 'Before spring reaches the mainland, Okinawa’s hills turn deep pink. Chase the earliest blossoms in a private car with our local driver.',
    hero3_kicker: 'AIRPORT TRANSFERS · DOOR TO DOOR', hero3_h: 'From arrival to your hotel, effortlessly.', hero3_p: 'No trains, no transfers. Step straight from arrivals into a private car with our local driver.',
    hero_note: 'Book directly on this site and pay securely by card via Stripe.',
    home_intro_h: 'A private car, a local driver, and a day that bends to you.',
    home_intro_p: 'We are a small Kansai team with our own vehicles and drivers. No shared rides, no fixed group timetable — tell us where you want to go, and we build the day around you.',
    svc_h: 'What we do',
    cat_charter: 'Charter Day Trips', cat_charter_d: 'A private car and driver for the day — go where you want, at your pace.',
    cat_airport: 'Airport Transfers', cat_airport_d: 'Door-to-door airport pickup and drop-off. No trains, no luggage drag.',
    cat_point: 'Point-to-Point Transfers', cat_point_d: 'Fixed-route transfers between cities, hotels and sights.',
    cat_multi: 'Multi-Day Tours', cat_multi_d: 'Multi-day journeys with stays along the way — built around you.',
    cat_companion: 'Companion Service', cat_companion_d: 'A local companion to walk with you — guiding, translating, photos.',
    cat_special: 'Special Offers', cat_special_d: 'Limited-time offers — when they are gone, they are gone.',
    reg_h: 'Explore Japan by region',
    map_okinawa: 'Okinawa',
    reg_p: 'Routes are organised by region. Pick a region to see its routes — details and prices are being prepared.',
    /* MVP Jan 11: two-region split map — drop these when the 8-region map returns. */
    reg_mvp_p: 'Two regions for now — Kansai and Tokyo. Pick one to see its routes. More regions coming soon.',
    reg_tokyo: 'Tokyo', reg_tokyo_d: 'Tokyo, Yokohama, Nikko, Hakone.',
    reg_hokkaido: 'Hokkaido', reg_hokkaido_d: 'Sapporo, Otaru, Furano, Hakodate.',
    reg_tohoku: 'Tohoku', reg_tohoku_d: 'Sendai, Aomori, Yamagata, Akita.',
    reg_kanto: 'Kanto', reg_kanto_d: 'Tokyo, Yokohama, Nikko, Hakone.',
    reg_chubu: 'Chubu', reg_chubu_d: 'Nagoya, Takayama, Kanazawa, Mt. Fuji.',
    reg_kansai: 'Kansai', reg_kansai_d: 'Osaka, Kyoto, Nara, Kobe.',
    reg_chugoku: 'Chugoku', reg_chugoku_d: 'Hiroshima, Okayama, Tottori, Matsue.',
    reg_shikoku: 'Shikoku', reg_shikoku_d: 'Takamatsu, Matsuyama, Tokushima, Kochi.',
    reg_kyushu: 'Kyushu & Okinawa', reg_kyushu_d: 'Fukuoka, Nagasaki, Kumamoto, Okinawa.',
    spots_h: 'Famous spots',
    trust_list_h: 'What we offer',
    t1b: 'Licensed operator', t1s: 'Green-plate vehicles',
    t2b: 'Real photos', t2s: 'Our own cars & drivers',
    t3b: 'Travel registration', t3s: 'Registration no. — to be added',
    t4b: 'English support', t4s: 'Reply within 24 hours',
    t5b: 'Private group only', t5s: 'Your group only — no shared rides',
    ph1s: 'Toyota Alphard — our main charter vehicle (photo to be replaced with real photos).',
    ph2s: 'Your driver — professional, local, English-speaking (photo to be replaced with real photos).',
    routes_h: 'Routes',
    routes_p: 'Private car, driver included. Prices are per vehicle, not per person. Routes are organised by region — pick a region below. Book directly on this site and pay by card.',
    filter_all: 'All',
    card_tbd: 'Route details TBD',
    card_duration: 'Duration: TBD',
    price_tbd: 'Price to be confirmed',
    price_from: 'From',
    routes_note: 'Routes are being prepared — details and prices to be confirmed.',
    bookBtn: 'Book →',
    view_routes: 'View routes →',
    view_all_regions: 'View all 8 regions →',
    about_h: 'About OK Travel',
    about_p: 'A small Kansai charter team. Our cars, our drivers, our name on the booking.',
    about_intro_h: 'Who we are',
    about_intro_p: 'Company introduction to be provided by the owner.',
    team_h: 'Our team',
    team_p: 'Team information to be provided by the owner.',
    team_ph: 'Team member — TBD',
    team_ph_s: 'Name and role to be added.',
    vehicles_h: 'Our vehicles & drivers',
    vehicles_p: 'Vehicle details and real photos to be provided by the owner.',
    company_h: 'Company information',
    company_p: 'Legal name, address and travel registration number to be provided by the owner.',
    how_h: 'How it works',
    s1h: 'Enquire', s1p: 'Tell us the date, the people, and where you want to go.',
    s2h: 'We plan', s2p: 'Within 24 hours you get a route and a price. Change it until it fits.',
    s3h: 'Confirm', s3p: 'Confirm the route and vehicle. Your car and driver are locked in.',
    s4h: 'Travel', s4p: 'Your driver meets you at the hotel. The day runs on your schedule.',
    rev_h: 'What our guests say',
    rev_p: 'Real guest reviews are being collected. Only genuine reviews will appear here — nothing invented.',
    faq_h: 'Common questions',
    faq1h: 'Is the price per person or per vehicle?', faq1p: 'Per vehicle. One price covers everyone in your group up to the seat count. Vehicles come in 5, 7 and 10 seats — a bigger car is better value for a bigger group.',
    faq2h: 'Can we change the plan on the day?', faq2p: 'Yes. Change it before the trip, or tell the driver on the day — as long as time allows. A change to another city may cost extra, and we will tell you first.',
    faq3h: 'How does overtime work?', faq3p: 'Standard service is 10 hours. Overtime is ¥5,000 per hour (under 10 seats). Late night 22:00–6:00 adds ¥2,000.',
    faq4h: 'How do we pay? What is the cancellation policy?', faq4p: 'Book directly on this site and pay securely by card via Stripe. Free cancellation up to 2 days before departure; inside 2 days the confirmation terms apply.',
    contact_h: 'Enquire about your trip',
    contact_p: 'Tell us your plan. We reply within 24 hours with a route and a price.',
    contact_info_h: 'Contact',
    info_addr_h: 'Address', info_addr_p: 'To be confirmed.',
    info_mail_h: 'Email', info_mail_p: 'To be confirmed.',
    info_tel_h: 'Phone', info_tel_p: 'To be confirmed.',
    map_ph: 'Map to be added once the address is confirmed.',
    contact_note_h: 'Book directly on this site',
    contact_note_p: 'Book here and pay securely by card via Stripe. For custom or multi-day trips, tell us your plan in the form below.',
    f_name: 'Name', f_contact: 'Contact (WhatsApp / LINE / WeChat)', f_date: 'Date', f_pax: 'Passengers',
    f_route: 'Category', f_vehicle: 'Vehicle', f_msg: 'Message',
    v_sedan: 'Sedan — up to 3 guests', v_alphard: 'Alphard — up to 6 guests', v_hiace: 'Hiace — up to 9 guests',
    f_submit: 'Send enquiry',
    confirmTitle: 'Thank you!',
    confirmEnq: 'We received your enquiry and will reply within 24 hours.',
    foot1: 'Kansai private car charter & custom tours.<br>Osaka, Japan',
    foot2h: 'Company', foot2: 'Company name, address and travel registration number to be added once confirmed.',
    foot3h: 'Contact', foot3: 'Enquiries via the form on the Contact page.<br>We reply within 24 hours.',
    copy: '© 2026 OK Travel International. All rights reserved.',
    hero_kicker: 'JAPAN · PRIVATE CHARTER',
    kicker_routes: 'ROUTES', kicker_services: 'SERVICES',
    kicker_region: 'REGION', kicker_regions: 'REGIONS',
    kicker_how: 'HOW IT WORKS', kicker_rev: 'REVIEWS', kicker_faq: 'FAQ',
    kicker_about: 'ABOUT', kicker_team: 'TEAM', kicker_vehicles: 'VEHICLES',
    kicker_company: 'COMPANY', kicker_contact: 'CONTACT',
    title_home: 'Home — OK Travel International',
    title_routes: 'Routes — OK Travel International',
    title_about: 'About — OK Travel International',
    title_contact: 'Enquire — OK Travel International'
  },
  zh: {
    nav_routes: '路线', nav_about: '关于我们', nav_contact: '询价',
    hero_h: '日本，按自己的节奏走。',
    hero_p: '本地司机私人包车，覆盖全日本，从北海道到冲绳。不赶路、不挤人——这一天按你的路线走。',
    hero_cta1: '查看路线', hero_cta2: '定制我的行程',
    hero2_kicker: '冲绳 · 樱花季', hero2_h: '日本最早的樱花季。', hero2_p: '春天还没到本州，冲绳的山丘就已染成深粉。坐上当地司机开的专车，去追最早的那一树樱花。',
    hero3_kicker: '机场接送 · 门到门', hero3_h: '从落地到酒店，一路轻松。', hero3_p: '无需换乘，也不必奔波。走出到达口，随我们的当地司机乘专车直达酒店。',
    hero_note: '本站直接预订，Stripe 信用卡安全支付。',
    home_intro_h: '一辆车，一位本地司机，一天按你的节奏走。',
    home_intro_p: '我们是关西本地的小团队，自己的车、自己的司机。不拼车、没有固定团的时间表——告诉我们你想去哪，这一天按你来安排。',
    svc_h: '我们的服务',
    cat_charter: '包车一日游', cat_charter_d: '私人包车一日游，司机全程陪同，想去哪就去哪。',
    cat_airport: '机场接送', cat_airport_d: '机场接送机，专车直达酒店，不用拖着行李挤电车。',
    cat_point: '点对点接送', cat_point_d: '城市之间、酒店与景点之间的固定路线接送。',
    cat_multi: '多日游', cat_multi_d: '多日深度行程，含住宿安排，按你的节奏定制。',
    cat_companion: '陪玩服务', cat_companion_d: '本地陪玩向导，陪同游览、翻译、拍照。',
    cat_special: '特惠', cat_special_d: '限时特惠，名额有限，先到先得。',
    reg_h: '按地区探索日本',
    map_okinawa: '冲绳',
    reg_p: '路线按地区整理。选择一个地区查看它的路线——详情与价格正在整理中。',
    reg_mvp_p: '目前先开通关西和东京两个地区，选一个查看路线，更多地区即将上线。',
    reg_tokyo: '东京', reg_tokyo_d: '东京、横滨、日光、箱根。',
    reg_hokkaido: '北海道', reg_hokkaido_d: '札幌、小樽、富良野、函馆。',
    reg_tohoku: '东北', reg_tohoku_d: '仙台、青森、山形、秋田。',
    reg_kanto: '关东', reg_kanto_d: '东京、横滨、日光、箱根。',
    reg_chubu: '中部', reg_chubu_d: '名古屋、高山、金泽、富士山。',
    reg_kansai: '关西', reg_kansai_d: '大阪、京都、奈良、神户。',
    reg_chugoku: '中国地区（日本）', reg_chugoku_d: '广岛、冈山、鸟取、松江。',
    reg_shikoku: '四国', reg_shikoku_d: '高松、松山、德岛、高知。',
    reg_kyushu: '九州·冲绳', reg_kyushu_d: '福冈、长崎、熊本、冲绳。',
    spots_h: '著名景点',
    trust_list_h: '我们可以提供的',
    t1b: '正规运营', t1s: '绿牌车辆',
    t2b: '真实照片', t2s: '自己的车和司机',
    t3b: '旅行业登记', t3s: '登记号待补充',
    t4b: '英文客服', t4s: '24小时内回复',
    t5b: '一车一团，不拼车', t5s: '只服务您的同行人，不拼车',
    ph1s: '埃尔法——主力包车车型（图片待更换为真实照片）。',
    ph2s: '司机——专业、本地、会英文（图片待更换为真实照片）。',
    routes_h: '路线',
    routes_p: '私人包车，含司机。价格按车算，不按人算。路线按地区整理——请在下面选择地区。本站直接预订，信用卡支付。',
    filter_all: '全部',
    card_tbd: '产品内容待填',
    card_duration: '时长：待填',
    price_tbd: '价格待确认',
    price_from: '起',
    routes_note: '路线正在整理中，详情与价格待确认。',
    bookBtn: '预订 →',
    view_routes: '查看路线 →',
    view_all_regions: '查看全部 8 个地区 →',
    about_h: '关于 OK Travel',
    about_p: '关西本地的小包车团队。自己的车、自己的司机、自己的名字接单。',
    about_intro_h: '我们是谁',
    about_intro_p: '公司介绍待老板提供。',
    team_h: '我们的团队',
    team_p: '团队信息待老板提供。',
    team_ph: '团队成员——待补充',
    team_ph_s: '姓名与职位待补充。',
    vehicles_h: '我们的车辆与司机',
    vehicles_p: '车辆详情与真实照片待老板提供。',
    company_h: '公司信息',
    company_p: '法人名、地址、旅行业登记号待老板提供。',
    how_h: '服务流程',
    s1h: '询价', s1p: '告诉我们日期、人数、想去的地方。',
    s2h: '定制', s2p: '24 小时内给你行程和报价，不满意再改。',
    s3h: '确认', s3p: '确认行程和车型，锁定车辆与司机。',
    s4h: '出行', s4p: '当天司机到酒店接你，按行程走，玩完送回。',
    rev_h: '客人的话',
    rev_p: '真实客人评价正在收集中。此处只展示真实评价，不使用虚构内容。',
    faq_h: '常见问题',
    faq1h: '包车价格是按人算还是按车算？', faq1p: '按车算。一车一价，人数在座位数以内价格不变。车型分 5 座、7 座、10 座，人数多选大车更划算。',
    faq2h: '可以临时改行程吗？', faq2p: '可以。出发前随时可以改，行程当天跟司机说也行，只要时间允许。跨城改动可能涉及额外费用，会提前告诉你。',
    faq3h: '超时怎么收费？', faq3p: '标准服务 10 小时，超时 ¥5,000 / 小时（10 座以下）。深夜 22:00–6:00 另加 ¥2,000。',
    faq4h: '怎么付款？取消政策是什么？', faq4p: '本站直接预订，Stripe 信用卡安全支付。出发 2 天前免费取消，2 天内取消按确认单约定收取费用。',
    contact_h: '咨询你的行程',
    contact_p: '告诉我们你的计划，24小时内回复路线和价格。',
    contact_info_h: '联系方式',
    info_addr_h: '地址', info_addr_p: '待确认。',
    info_mail_h: '邮箱', info_mail_p: '待确认。',
    info_tel_h: '电话', info_tel_p: '待确认。',
    map_ph: '地址确认后补充地图。',
    contact_note_h: '本站直接预订',
    contact_note_p: '本站直接预订，Stripe 信用卡安全支付。定制或多日行程，请在下方表单告诉我们你的计划。',
    f_name: '姓名', f_contact: '联系方式（WhatsApp / LINE / 微信）', f_date: '日期', f_pax: '人数',
    f_route: '分类', f_vehicle: '车型', f_msg: '留言',
    v_sedan: '轿车 — 最多 3 人', v_alphard: '埃尔法 — 最多 6 人', v_hiace: '海狮 — 最多 9 人',
    f_submit: '发送咨询',
    confirmTitle: '谢谢！',
    confirmEnq: '已收到你的咨询，24小时内回复。',
    foot1: '关西私人包车与定制行程<br>日本大阪',
    foot2h: '公司信息', foot2: '公司名、地址、旅行业登记号，确认后补充。',
    foot3h: '联系我们', foot3: '请通过询价页的表单咨询<br>24小时内回复。',
    copy: '© 2026 OK Travel International 版权所有。',
    hero_kicker: '日本 · 私人包车',
    kicker_routes: '路线', kicker_services: '服务',
    kicker_region: '地区', kicker_regions: '地区',
    kicker_how: '服务流程', kicker_rev: '客人评价', kicker_faq: '常见问题',
    kicker_about: '关于我们', kicker_team: '团队', kicker_vehicles: '车辆与司机',
    kicker_company: '公司信息', kicker_contact: '联系方式',
    title_home: '首页 — OK Travel International',
    title_routes: '路线 — OK Travel International',
    title_about: '关于我们 — OK Travel International',
    title_contact: '询价 — OK Travel International'
  }
};

/* zh-CN is the 'zh' dictionary (Simplified Chinese, translated).
   The other 7 are empty scaffolding — t(k) falls back to EN until
   the translations are added. */
I18N['zh-CN'] = I18N.zh;
I18N['zh-TW'] = {};
I18N.ja = {};
I18N.ko = {};
I18N.fr = {};
I18N.de = {};
I18N.es = {};
I18N.it = {};

/* 9 languages: en + zh-CN translated; the other 7 fall back to EN
   for now. Stored 'zh' (the old toggle's value) maps to 'zh-CN'. */
const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'zh-CN', label: '简体中文' },
  { code: 'zh-TW', label: '繁體中文' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
  { code: 'es', label: 'Español' },
  { code: 'it', label: 'Italiano' }
];
function normLang(v) {
  if (v === 'zh') return 'zh-CN';
  return LANGS.some(l => l.code === v) ? v : 'en';
}
let lang = 'en';
try { lang = normLang(localStorage.getItem('okt_lang')); } catch (e) { lang = 'en'; }
function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }

function setLang(l) {
  lang = normLang(l);
  try { localStorage.setItem('okt_lang', lang); } catch (e) {}
  document.documentElement.lang = lang;
  applyLang();
}

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.innerHTML = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-alt-en]').forEach(el => {
    el.alt = lang === 'zh-CN' ? (el.getAttribute('data-alt-zh') || el.getAttribute('data-alt-en')) : el.getAttribute('data-alt-en');
  });
  const tk = document.body && document.body.getAttribute('data-title');
  if (tk) document.title = t(tk);
  const sel = document.getElementById('langSelect');
  if (sel) sel.value = lang;
  if (typeof renderRegionMap === 'function') renderRegionMap();
  if (typeof renderRouteSelect === 'function') renderRouteSelect();
  if (typeof window.equalizeHeroSlides === 'function') window.equalizeHeroSlides();
  applyCurrency();
}

/* Currency switcher: prices are stored in USD (data-price-usd) and
   converted at render time. Rates come from Frankfurter (free, no
   key), cached 24h in localStorage; if the fetch fails (file://
   preview, offline) a built-in approximate table is used so prices
   still show. The fallback rates are approximate, not live rates. */
const CURRENCIES = ['USD', 'JPY', 'CNY', 'HKD', 'TWD', 'EUR', 'GBP', 'AUD', 'SGD', 'KRW'];
const CUR_SYMBOLS = { USD: '$', JPY: '¥', CNY: '¥', HKD: 'HK$', TWD: 'NT$', EUR: '€', GBP: '£', AUD: 'A$', SGD: 'S$', KRW: '₩' };
/* Fallback rates, USD base, approximate (Dec 2026). Only used when
   Frankfurter is unreachable and no cached rates exist. */
const FALLBACK_RATES = { USD: 1, JPY: 155, CNY: 7.3, HKD: 7.8, TWD: 32, EUR: 0.92, GBP: 0.79, AUD: 1.52, SGD: 1.35, KRW: 1400 };
let rates = null;
let currency = 'USD';
try { currency = localStorage.getItem('okt_currency') || 'USD'; } catch (e) { currency = 'USD'; }
if (CURRENCIES.indexOf(currency) === -1) currency = 'USD';

function fmtPrice(usd) {
  const rate = (rates && rates[currency]) || FALLBACK_RATES[currency] || 1;
  const v = Math.round(usd * rate);
  /* Intl groups the digits; the symbol comes from our own map so the
     sign is identical in every browser locale (Intl's currency style
     renders CNY as "CN¥" in en-US and "元" in ja-JP). */
  const num = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(v);
  return (CUR_SYMBOLS[currency] || '') + num;
}
function renderPrices() {
  document.querySelectorAll('[data-price-usd]').forEach(el => {
    const usd = parseFloat(el.getAttribute('data-price-usd'));
    if (isNaN(usd)) return;
    const f = fmtPrice(usd);
    el.textContent = lang === 'zh-CN' ? f + t('price_from') : t('price_from') + ' ' + f;
  });
}
function applyCurrency() {
  renderPrices();
  const sel = document.getElementById('curSelect');
  if (sel) sel.value = currency;
}
function setCurrency(c) {
  if (CURRENCIES.indexOf(c) === -1) c = 'USD';
  currency = c;
  try { localStorage.setItem('okt_currency', currency); } catch (e) {}
  applyCurrency();
}
function loadRates() {
  try {
    const cached = JSON.parse(localStorage.getItem('okt_rates') || 'null');
    if (cached && cached.ts && cached.rates && Date.now() - cached.ts < 24 * 3600 * 1000) {
      rates = cached.rates;
      applyCurrency();
      return;
    }
  } catch (e) {}
  if (typeof fetch === 'function') {
    fetch('https://api.frankfurter.app/latest?from=USD').then(r => r.json()).then(d => {
      if (d && d.rates) {
        rates = d.rates;
        try { localStorage.setItem('okt_rates', JSON.stringify({ ts: Date.now(), rates: d.rates })); } catch (e) {}
        applyCurrency();
      }
    }).catch(() => {});
  }
}

/* home: interactive Japan map. At full view NO region is selected and
   there is no side panel at all — the map stands alone, centred and
   wider. Click a region and the map zooms into it and STAYS there (no
   shrink-back) while the panel fades in; clicking another region
   animates from the current zoomed view to the new one. "View all 8
   regions →" below the map resets it to full Japan and hides the
   panel again. When a region is picked, the panel's four groups fade
   in one after another, top to bottom, each sliding ~24px from its
   direction (groups 1/2/4 from the right, group 3 from the left).
   The panel's "View routes" link opens routes.html#<region>. Labels,
   panel name/destinations, spots and route rows are baked into the
   HTML in English, so the page is complete even if this script never
   runs (e.g. a file preview with scripts disabled); JS only
   enhances. */
const FULL_VB = [-12, -12, 568, 788];
/* Famous spots per region — real public places only, no invented
   prices or routes. Names + one-liners in both languages. */
const SPOTS = {
  hokkaido: [
    { en: ['Sapporo', "Hokkaido's capital — beer, ramen and the Snow Festival."], zh: ['札幌', '北海道首府，啤酒、拉面与雪祭。'] },
    { en: ['Otaru', 'Canal town with glassworks and fresh seafood.'], zh: ['小樽', '运河小城，玻璃工艺与新鲜海鲜。'] },
    { en: ['Furano', 'Lavender fields in summer, powder snow in winter.'], zh: ['富良野', '夏天薰衣草花田，冬天粉雪。'] },
    { en: ['Shiretoko', 'Wild peninsula, a UNESCO World Heritage site.'], zh: ['知床', '原始半岛，世界自然遗产。'] }
  ],
  tohoku: [
    { en: ['Matsushima', "Pine-covered islands, one of Japan's three great views."], zh: ['松岛', '松岛群岛，日本三景之一。'] },
    { en: ['Hirosaki Castle', 'Cherry blossoms around a northern castle keep.'], zh: ['弘前城', '北国城堡与樱花。'] },
    { en: ['Zao', 'Snow monsters in winter, crater lake in summer.'], zh: ['藏王', '冬天树冰，夏天火山口湖。'] },
    { en: ['Sendai', 'The City of Trees, gateway to the north.'], zh: ['仙台', '杜之都，东北的门户。'] }
  ],
  kanto: [
    { en: ['Senso-ji Temple', "Tokyo's oldest temple, through the Kaminarimon gate."], zh: ['浅草寺', '东京最古老的寺庙，穿过雷门。'] },
    { en: ['Tokyo Skytree', '634m tower with views across the whole city.'], zh: ['东京晴空塔', '634 米高塔，俯瞰全城。'] },
    { en: ['Nikko Toshogu', 'Ornate shrine of Tokugawa Ieyasu in the cedar forest.'], zh: ['日光东照宫', '德川家康的华丽神社，藏于杉林之中。'] },
    { en: ['Hakone', 'Lake Ashi, hot springs and Mt. Fuji views.'], zh: ['箱根', '芦之湖、温泉与富士山景。'] }
  ],
  chubu: [
    { en: ['Mt. Fuji', "Japan's highest peak, seen from the Five Lakes."], zh: ['富士山', '日本最高峰，五湖眺望。'] },
    { en: ['Takayama', 'Old town streets and morning markets in the mountains.'], zh: ['高山', '山间古街与早市。'] },
    { en: ['Shirakawa-go', 'Gassho farmhouses, a UNESCO village.'], zh: ['白川乡', '合掌造村落，世界文化遗产。'] },
    { en: ['Nagoya Castle', 'Golden shachi roof and samurai history.'], zh: ['名古屋城', '金鯱屋顶与武士历史。'] }
  ],
  kansai: [
    { en: ['Osaka Castle', "Osaka's landmark castle, rebuilt keep and park."], zh: ['大阪城', '大阪的地标天守阁与城公园。'] },
    { en: ['Dotonbori', 'Neon signs, street food and the Glico runner.'], zh: ['道顿堀', '霓虹招牌、街头小吃与格力高跑者。'] },
    { en: ['Kiyomizu-dera', 'Wooden stage over the hillside, a Kyoto icon.'], zh: ['清水寺', '悬空木舞台，京都的象征。'] },
    { en: ['Fushimi Inari Taisha', 'Ten thousand vermilion torii gates up the mountain.'], zh: ['伏见稻荷大社', '万座朱红鸟居沿山而上。'] }
  ],
  chugoku: [
    { en: ['Itsukushima Shrine', 'The great torii standing in the sea at Miyajima.'], zh: ['严岛神社', '宫岛海上大鸟居。'] },
    { en: ['Hiroshima Peace Memorial', 'The Atomic Bomb Dome and the Peace Memorial Park.'], zh: ['广岛和平纪念公园', '原爆圆顶馆与和平纪念公园。'] },
    { en: ['Tottori Sand Dunes', "Japan's largest sand dunes by the Sea of Japan."], zh: ['鸟取沙丘', '日本最大沙丘，面朝日本海。'] },
    { en: ['Korakuen Garden', "One of Japan's three great gardens, in Okayama."], zh: ['后乐园', '日本三名园之一，冈山。'] }
  ],
  shikoku: [
    { en: ['Ritsurin Garden', 'A classic strolling garden in Takamatsu.'], zh: ['栗林公园', '高松的经典回游式庭园。'] },
    { en: ['Dogo Onsen', "Japan's oldest hot spring, in Matsuyama."], zh: ['道后温泉', '日本最古老的温泉，松山。'] },
    { en: ['Naoshima', 'Art island with museums by the sea.'], zh: ['直岛', '海边的艺术之岛。'] },
    { en: ['Iya Valley', 'Deep gorges and vine bridges in the mountains.'], zh: ['祖谷', '山间深谷与蔓桥。'] }
  ],
  kyushu: [
    { en: ['Kumamoto Castle', "One of Japan's great castles, rebuilt after the quake."], zh: ['熊本城', '日本名城，震后重建。'] },
    { en: ['Beppu & Yufuin', 'Hot-spring towns at the foot of Mt. Yufu.'], zh: ['别府·由布院', '由布岳下的温泉小镇。'] },
    { en: ['Sakurajima', 'The active volcano across the bay from Kagoshima.'], zh: ['樱岛', '鹿儿岛湾对岸的活火山。'] },
    { en: ['Shuri Castle', "The Ryukyu Kingdom's palace in Okinawa."], zh: ['首里城', '琉球王国的王宫，冲绳。'] }
  ]
};
let mapSelected = null;
let mapInit = false;
let mapSeq = 0;
let mapZoomAnim = null;
function renderRegionMap() {
  const svg = document.getElementById('japanMap');
  if (!svg) return;
  svg.querySelectorAll('.map-label').forEach(el => { el.textContent = t('reg_' + el.getAttribute('data-label')); });
  const ok = svg.querySelector('.inset-label');
  if (ok) ok.textContent = t('map_okinawa');
  if (!mapInit) {
    mapInit = true;
    const reset = document.getElementById('mapResetLink');
    if (reset) reset.addEventListener('click', function (e) { e.preventDefault(); mapReset(); });
    svg.addEventListener('pointerover', function (e) {
      const p = e.target && e.target.closest ? e.target.closest('[data-region]') : null;
      if (p) mapHighlight(p.getAttribute('data-region'));
    });
    svg.addEventListener('pointerleave', function () { mapHighlight(mapSelected); });
    svg.addEventListener('click', function (e) {
      const p = e.target && e.target.closest ? e.target.closest('[data-region]') : null;
      if (!p) return;
      mapSelect(p.getAttribute('data-region'));
    });
    mapHighlight(null);
  } else {
    mapHighlight(mapSelected);
    if (mapSelected) mapShow(mapSelected);
  }
}
function mapHighlight(id) {
  const svg = document.getElementById('japanMap');
  if (!svg) return;
  svg.querySelectorAll('.jp-pref').forEach(p => p.classList.toggle('active', p.getAttribute('data-region') === id));
  svg.querySelectorAll('.map-label').forEach(l => l.classList.toggle('active', l.getAttribute('data-label') === id));
}
function mapShow(id) {
  const name = document.getElementById('mapPanelName');
  const dest = document.getElementById('mapPanelDest');
  const link = document.getElementById('mapPanelLink');
  if (!name || !dest || !link) return;
  name.textContent = t('reg_' + id);
  dest.textContent = t('reg_' + id + '_d');
  link.textContent = t('view_routes');
  link.href = 'routes.html#' + id;
  const h = document.getElementById('mapPanelSpotsH');
  if (h) h.textContent = t('spots_h');
  /* spots are split across two stagger groups: 1–3 in the second group,
     spot 4 in the third (with the Charter Day Trips row). */
  const spots = document.getElementById('mapPanelSpots');
  const tail = document.getElementById('mapPanelSpotsTail');
  if (spots && tail) {
    const list = SPOTS[id] || [];
    const li = s => { const v = s[lang === 'zh-CN' ? 'zh' : lang] || s.en; return '<li><b>' + v[0] + '</b><span>' + v[1] + '</span></li>'; };
    spots.innerHTML = list.slice(0, 3).map(li).join('');
    tail.innerHTML = list.slice(3).map(li).join('');
  }
  const photo = document.getElementById('mapPanelPhoto');
  if (photo) {
    /* only Kansai has a clearly matching demo photo (Kyoto, Kinkaku-ji);
       other regions show no photo rather than a wrong one. */
    const img = photo.querySelector('img');
    if (id === 'kansai') {
      photo.classList.remove('hidden');
      if (img) img.alt = lang === 'zh-CN' ? '京都 · 金阁寺' : 'Kyoto — Kinkaku-ji';
    } else {
      photo.classList.add('hidden');
    }
  }
}
/* show the panel (and the reset link) the first time a region is
   picked. The container fades/slides in; the groups stagger in from
   mapSelect. A pending hide is cancelled by the token. */
let panelHideToken = 0;
function showPanel() {
  panelHideToken++;
  const wrap = document.querySelector('.map-wrap');
  if (wrap) { wrap.classList.remove('panel-out'); wrap.classList.add('has-panel'); }
  const rw = document.getElementById('mapResetWrap');
  if (rw) rw.classList.add('show');
}
/* hide the panel with a fade-out; only once the transition finishes
   does it go display:none (removing .has-panel) so no empty box is
   ever left behind. */
function hidePanel() {
  const tk = ++panelHideToken;
  const wrap = document.querySelector('.map-wrap');
  if (wrap) {
    wrap.classList.add('panel-out');
    setTimeout(function () {
      if (tk !== panelHideToken) return;
      wrap.classList.remove('has-panel');
      wrap.classList.remove('panel-out');
    }, 380);
  }
  const rw = document.getElementById('mapResetWrap');
  if (rw) rw.classList.remove('show');
}
/* click choreography: fill the panel and show it, then the main map
   zooms into the region (600ms) and HOLDS there — no shrink-back.
   The panel's four groups stagger in as the zoom runs. Clicking
   another region animates from the current zoomed view to the new
   one; clicking the already-selected region just replays the panel
   stagger. A new click cancels the running sequence (seq token +
   cancelled rAF). */
function mapSelect(id) {
  mapSelected = id;
  mapHighlight(id);
  const svg = document.getElementById('japanMap');
  if (!svg) return;
  mapShow(id);
  showPanel();
  const seq = ++mapSeq;
  const frame = zoomFrameFor(id);
  if (!frame) { staggerPanel(); return; }
  if (sameVB(currentVB(svg), frame)) { staggerPanel(); return; }
  svg.classList.add('zooming');
  staggerPanel();
  animateViewBox(svg, frame, 600, function () {
    if (seq !== mapSeq) return;
    fitLabels(FULL_VB[2] / frame[2]);
    svg.classList.add('zoomed');
    svg.classList.remove('zooming');
  });
}
/* "View all 8 regions →": animate the map back to full Japan AND hide
   the panel (fade out). The section returns to the centred full-width
   map; the reset link hides again. No stale selection remains. */
function mapReset() {
  const svg = document.getElementById('japanMap');
  if (!svg) return;
  mapSelected = null;
  mapHighlight(null);
  hidePanel();
  const seq = ++mapSeq;
  if (sameVB(currentVB(svg), FULL_VB)) {
    fitLabels(1);
    svg.classList.remove('zoomed');
    return;
  }
  svg.classList.add('zooming');
  animateViewBox(svg, FULL_VB, 600, function () {
    if (seq !== mapSeq) return;
    fitLabels(1);
    svg.classList.remove('zoomed');
    svg.classList.remove('zooming');
  });
}
function currentVB(svg) {
  return (svg.getAttribute('viewBox') || FULL_VB.join(' ')).split(/\s+/).map(Number);
}
function sameVB(a, b) {
  return a.every((v, i) => Math.abs(v - b[i]) < 1);
}
/* stagger the panel's four groups in, top to bottom (~120ms apart).
   Direction comes from each group's class: stg-r enters from the
   right, stg-l from the left. */
function staggerPanel() {
  const groups = document.querySelectorAll('#mapPanel .stg');
  groups.forEach(function (g, i) {
    g.classList.remove('stg-in');
    void g.offsetWidth;
    g.style.animationDelay = (i * 120) + 'ms';
    g.classList.add('stg-in');
  });
}
/* keep map labels at a constant on-screen size whatever the zoom:
   font-size (user units) = base / zoomFactor. At factor 1 the inline
   size is removed so the stylesheet value applies. */
function fitLabels(zoomFactor) {
  document.querySelectorAll('#japanMap .map-label').forEach(function (el) {
    el.style.fontSize = zoomFactor > 1.01 ? (20 / zoomFactor).toFixed(2) + 'px' : '';
  });
  document.querySelectorAll('#japanMap .inset-label').forEach(function (el) {
    el.style.fontSize = zoomFactor > 1.01 ? (17 / zoomFactor).toFixed(2) + 'px' : '';
  });
}
/* frame for a region: the region's path bbox (speck-filtered), widened
   just enough that the region's label — rescaled to its zoomed size —
   fits inside the frame instead of clipping at the edge (Kyushu's
   label sits at the right edge of its landmass). Two passes: the
   widened frame changes the zoom factor, which changes the label's
   rescaled size, so re-check once. */
function zoomFrameFor(id) {
  const svg = document.getElementById('japanMap');
  if (!svg) return null;
  const bb = regionBBox(id);
  if (!bb) return null;
  let frame = zoomTarget(svg, bb);
  const label = svg.querySelector('.map-label[data-label="' + id + '"]');
  if (label) {
    const lx = parseFloat(label.getAttribute('x') || '0');
    for (let pass = 0; pass < 2; pass++) {
      const zf = FULL_VB[2] / frame[2];
      const halfW = label.textContent.length * 0.32 * (20 / zf) * 1.3;
      if (lx - halfW < frame[0]) { const d = frame[0] - (lx - halfW); frame[0] -= d; frame[2] += d; }
      if (lx + halfW > frame[0] + frame[2]) frame[2] = (lx + halfW) - frame[0];
    }
    const rect = svg.getBoundingClientRect();
    const aspect = (rect.width > 0 && rect.height > 0) ? rect.width / rect.height : 1.5;
    frame[3] = frame[2] / aspect;
    frame[1] = bb.y + bb.h / 2 - frame[3] / 2;
  }
  return frame;
}
function regionBBox(id) {
  const svg = document.getElementById('japanMap');
  if (!svg) return null;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  svg.querySelectorAll('.jp-pref').forEach(p => {
    if (p.getAttribute('data-region') !== id) return;
    if (p.closest('.okinawa-inset')) return;
    let b; try { b = p.getBBox(); } catch (e) { return; }
    /* skip specks: paths under 100 sq units are island dots (e.g. the
       Izu chain trailing south of Kanto to y~613). Letting them stretch
       the frame would shrink the main landmass to a speck. */
    if (!b || (b.width * b.height < 100)) return;
    x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y);
    x1 = Math.max(x1, b.x + b.width); y1 = Math.max(y1, b.y + b.height);
  });
  if (!isFinite(x0)) return null;
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}
function zoomTarget(svg, bb) {
  const rect = svg.getBoundingClientRect();
  const aspect = (rect.width > 0 && rect.height > 0) ? rect.width / rect.height : 1.5;
  let w = bb.w * 1.24, h = bb.h * 1.24;
  if (w / h > aspect) h = w / aspect; else w = h * aspect;
  return [bb.x + bb.w / 2 - w / 2, bb.y + bb.h / 2 - h / 2, w, h];
}
function animateViewBox(svg, target, dur, done) {
  const cur = (svg.getAttribute('viewBox') || FULL_VB.join(' ')).split(/\s+/).map(Number);
  if (!dur) { svg.setAttribute('viewBox', target.map(n => n.toFixed(1)).join(' ')); if (done) done(); return; }
  if (mapZoomAnim) cancelAnimationFrame(mapZoomAnim);
  const t0 = performance.now();
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const step = now => {
    const p = Math.min(1, (now - t0) / dur);
    const e = ease(p);
    svg.setAttribute('viewBox', cur.map((c, i) => (c + (target[i] - c) * e).toFixed(1)).join(' '));
    if (p < 1) mapZoomAnim = requestAnimationFrame(step);
    else { mapZoomAnim = null; if (done) done(); }
  };
  mapZoomAnim = requestAnimationFrame(step);
}

/* enquiry form: category select + thank-you only (no price math) */
function renderRouteSelect() {
  const sel = document.getElementById('fRoute');
  if (!sel) return;
  const cur = sel.value;
  sel.innerHTML = CATS.map(c => '<option value="' + c.id + '">' + t('cat_' + c.id) + '</option>').join('');
  const q = new URLSearchParams(location.search).get('cat');
  if (q && CATS.some(c => c.id === q)) sel.value = q;
  else if (cur && CATS.some(c => c.id === cur)) sel.value = cur;
}
function submitForm(e) {
  e.preventDefault();
  const name = document.getElementById('fName').value.trim();
  const box = document.getElementById('form-result');
  box.style.display = 'block';
  box.innerHTML = '<b>' + t('confirmTitle') + '</b> ' + t('confirmEnq') + (name ? '<br>' + name : '');
  box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  return false;
}

/* hero slideshow: 3 slides, each with its own text + background.
   JS-driven (6s auto-advance, clickable dots) so text and image
   always change together. Slides 2/3 are placeholders until the
   owner supplies their content. */
(function () {
  const slides = document.querySelectorAll('.hero-slide');
  const bgs = document.querySelectorAll('.hero-bg img, .hero-bg .hero-ph');
  const d = document.getElementById('heroDots');
  if (!slides.length || !bgs.length) return;
  const bs = d ? d.querySelectorAll('button') : [];
  let cur = 0, timer = null;
  function show(n) {
    cur = (n + slides.length) % slides.length;
    slides.forEach((s, j) => s.classList.toggle('on', j === cur));
    bgs.forEach((b, j) => b.classList.toggle('on', j === cur));
    bs.forEach((b, j) => b.classList.toggle('on', j === cur));
  }
  function arm() { clearInterval(timer); timer = setInterval(function () { show(cur + 1); }, 6000); }
  bs.forEach((b, j) => b.addEventListener('click', function () { show(j); arm(); }));
  /* Keep all slides the same height (the tallest one) so the text
     block never jumps when the slide changes. Hidden slides are
     display:none, so show each one in-flow just long enough to
     measure it (no repaint happens mid-task, so nothing flashes).
     minHeight is cleared first so a previous value can't inflate
     the reading. */
  function measureSlide(s) {
    s.style.minHeight = '';
    const wasHidden = !s.classList.contains('on');
    if (wasHidden) s.style.display = 'block';
    const h = s.offsetHeight;
    if (wasHidden) s.style.display = '';
    return h;
  }
  function equalize() {
    let max = 0;
    slides.forEach(s => { const h = measureSlide(s); if (h > max) max = h; });
    if (max > 0) slides.forEach(s => { s.style.minHeight = max + 'px'; });
  }
  window.equalizeHeroSlides = equalize;
  show(0); arm(); equalize();
  window.addEventListener('load', equalize);
  setTimeout(equalize, 1000);
  let rT = null;
  window.addEventListener('resize', function () { clearTimeout(rT); rT = setTimeout(equalize, 150); });
})();

applyLang();
loadRates();
