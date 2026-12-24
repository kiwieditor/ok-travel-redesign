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
    title_contact: 'Enquire — OK Travel International',
    pd_back: '← Back to routes',
    pd_ph_main: 'Main photo — placeholder',
    pd_ph_thumb: 'Photo — placeholder',
    pd_intro_h: 'Introduction',
    pd_intro_tbd: 'Introduction text to be added once the product details arrive.',
    pd_itin_h: 'Itinerary',
    pd_itin_tbd: 'Itinerary to be added once the product details arrive.',
    pd_stop_tbd: 'Details to be added',
    pd_duration: 'Duration',
    pd_group: 'Group size',
    pd_book_h: 'Book this trip',
    pd_per_vehicle: 'Per vehicle, not per person',
    pd_kansai_charter: 'Kansai Day Charter',
    pd_kansai_airport: 'Kansai Airport Transfer',
    pd_kansai_multi: 'Kansai Multi-Day Tour',
    pd_tokyo_charter: 'Tokyo Day Charter',
    pd_tokyo_airport: 'Tokyo Airport Transfer',
    pd_tokyo_multi: 'Tokyo Multi-Day Tour',
    title_product: 'Product — OK Travel International',
    pd_intro_37449: 'A full-day private charter across Kansai, with your own car and driver. Priced by vehicle type — includes a full day of charter service.',
    pd_tiers_h: 'Price by vehicle',
    pd_seat5: '5-seater',
    pd_seat7: '7-seater',
    pd_seat9: '9-seater',
    nav_airport: 'Airport Transfers',
    title_airport: 'Airport Transfers — OK Travel International',
    ap_h: 'Airport transfers, door to door.',
    ap_p: 'Pick your airport and destination. We show the route and the price — then you book.',
    ap_from_h: 'From',
    ap_to_h: 'To',
    ap_from_ph: 'Search an airport…',
    ap_to_ph: 'Search a hotel, station or address…',
    ap_flight: 'Flight number',
    ap_flight_ph: 'e.g. NH123 (optional)',
    ap_popular: 'Popular destinations',
    ap_searching: 'Searching…',
    ap_noresult: 'No results — try another name',
    ap_need_both: 'Pick an airport and a destination first',
    ap_summary_h: 'Your transfer',
    ap_note: 'Price is per vehicle, not per person. Meet & greet at arrivals included.',
    ap_book: 'Book this transfer',
    ap_route_h: 'Route',
    ap_dist: 'Distance',
    ap_dur: 'Driving time',
    ap_time: 'Time',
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
    title_contact: '询价 — OK Travel International',
    pd_back: '← 返回路线',
    pd_ph_main: '主图占位',
    pd_ph_thumb: '图片占位',
    pd_intro_h: '简介',
    pd_intro_tbd: '产品信息到后补充简介。',
    pd_itin_h: '行程',
    pd_itin_tbd: '产品信息到后补充行程。',
    pd_stop_tbd: '详情待补充',
    pd_duration: '时长',
    pd_group: '人数',
    pd_book_h: '预订此行程',
    pd_per_vehicle: '按车计价，非按人',
    pd_kansai_charter: '关西包车一日游',
    pd_kansai_airport: '关西机场接送',
    pd_kansai_multi: '关西多日游',
    pd_tokyo_charter: '东京包车一日游',
    pd_tokyo_airport: '东京机场接送',
    pd_tokyo_multi: '东京多日游',
    title_product: '产品 — OK Travel International',
    pd_intro_37449: '关西地区包车一日游，专车专导，按车型定价，含一日包车服务。',
    pd_tiers_h: '按车型定价',
    pd_seat5: '5座',
    pd_seat7: '7座',
    pd_seat9: '9座',
    nav_airport: '机场接送',
    title_airport: '机场接送 — OK Travel International',
    ap_h: '机场接送，门到门。',
    ap_p: '选机场和目的地，我们显示路线和价格，然后你预订。',
    ap_from_h: '出发地',
    ap_to_h: '目的地',
    ap_from_ph: '搜索机场…',
    ap_to_ph: '搜索酒店、车站或地址…',
    ap_flight: '航班号',
    ap_flight_ph: '例如 NH123（可选）',
    ap_popular: '热门目的地',
    ap_searching: '搜索中…',
    ap_noresult: '没有结果，换个名字试试',
    ap_need_both: '请先选机场和目的地',
    ap_summary_h: '你的接送',
    ap_note: '价格按车算，不是按人算。到达大厅接机已包含。',
    ap_book: '预订这次接送',
    ap_route_h: '路线',
    ap_dist: '距离',
    ap_dur: '车程',
    ap_time: '时间',
  }
};

/* zh-CN is the 'zh' dictionary (Simplified Chinese, translated).
   The other 7 languages are translated from the en dictionary via
   Gemini (Dec 23 2026, reviewed) — full 156-key dictionaries. */
I18N['zh-CN'] = I18N.zh;
I18N['zh-TW'] = {
  nav_routes: '路線',
  nav_about: '關於我們',
  nav_contact: '洽詢',
  hero_h: '日本，照自己的步調走。',
  hero_p: '從北海道到沖繩，全日本私人專車包車，由在地司機接送。不趕行程、不人擠人——今天怎麼走，由您決定。',
  hero_cta1: '查看路線',
  hero_cta2: '幫我規劃行程',
  hero2_kicker: '沖繩 · 季節限定',
  hero2_h: '日本最早的櫻花季。',
  hero2_p: '春天還沒抵達本州，沖繩的山丘已染上一片深粉。搭上專車、跟著在地司機，追最早的櫻花。',
  hero3_kicker: '機場接送 · 門到門',
  hero3_h: '下機到飯店，輕鬆直達。',
  hero3_p: '不用搭電車、不用轉車。一下飛機，直接坐上專車，由在地司機送您到飯店。',
  hero_note: '直接在本站預約，並透過 Stripe 安全刷卡付款。',
  home_intro_h: '一台專車、一個在地司機，和一個為您而調整的一天。',
  home_intro_p: '我們是關西的小團隊，自有車輛與司機。不併團、沒有固定的團體行程——告訴我們想去哪裡，我們為您安排這一天。',
  svc_h: '服務項目',
  cat_charter: '一日包車',
  cat_charter_d: '專車與司機全天隨行，想去哪、待多久都由您決定。',
  cat_airport: '機場接送',
  cat_airport_d: '機場直達門口，免轉車、免扛行李。',
  cat_point: '點對點接送',
  cat_point_d: '城市、飯店與景點之間的固定路線專車接送。',
  cat_multi: '多日包車',
  cat_multi_d: '跨天數、含沿途住宿的專屬路線，依您的想法量身規劃。',
  cat_companion: '地陪服務',
  cat_companion_d: '在地夥伴同行，帶路、翻譯、幫拍照一次搞定。',
  cat_special: '限時優惠',
  cat_special_d: '限量推出，售完即止。',
  reg_h: '按地區探索日本',
  map_okinawa: '沖繩',
  reg_p: '路線按地區分類，點一個地區查看路線——詳細內容與價格正在準備中。',
  reg_mvp_p: '目前先開放兩個地區——關西與東京。點一個地區查看路線，更多地區即將推出。',
  reg_tokyo: '東京',
  reg_tokyo_d: '東京、橫濱、日光、箱根。',
  reg_hokkaido: '北海道',
  reg_hokkaido_d: '札幌、小樽、富良野、函館。',
  reg_tohoku: '東北',
  reg_tohoku_d: '仙台、青森、山形、秋田。',
  reg_kanto: '關東',
  reg_kanto_d: '東京、橫濱、日光、箱根。',
  reg_chubu: '中部',
  reg_chubu_d: '名古屋、高山、金澤、富士山。',
  reg_kansai: '關西',
  reg_kansai_d: '大阪、京都、奈良、神戶。',
  reg_chugoku: '中國地區',
  reg_chugoku_d: '廣島、岡山、鳥取、松江。',
  reg_shikoku: '四國',
  reg_shikoku_d: '高松、松山、德島、高知。',
  reg_kyushu: '九州 & 沖繩',
  reg_kyushu_d: '福岡、長崎、熊本、沖繩。',
  spots_h: '熱門景點',
  trust_list_h: '我們的承諾',
  t1b: '合法營運',
  t1s: '合法綠牌營業車',
  t2b: '實車實拍',
  t2s: '自營車輛與司機',
  t3b: '旅行業登記',
  t3s: '登記編號待補上',
  t4b: '英文客服',
  t4s: '24 小時內回覆',
  t5b: '專屬包車',
  t5s: '僅限同團，絕不併車',
  ph1s: 'Toyota Alphard——我們的主力包車（照片將替換為實拍）。',
  ph2s: '您的司機——專業、在地、會說英文（照片將替換為實拍）。',
  routes_h: '精選路線',
  routes_p: '私人專車含司機，按車計價而非按人頭算。路線依地區分類，請從下方挑選地區，並直接在本站預約刷卡。',
  filter_all: '全部',
  card_tbd: '路線詳情待定',
  card_duration: '行程時間：待定',
  price_tbd: '價格待確認',
  price_from: '起價',
  routes_note: '路線規劃中——詳細內容與報價待確認。',
  bookBtn: '立即預約 →',
  view_routes: '查看路線 →',
  view_all_regions: '查看全部 8 個地區 →',
  about_h: '關於 OK Travel',
  about_p: '紮根 Kansai 的小團隊。自營車輛、自家司機，直接對您負責。',
  about_intro_h: '我們是誰',
  about_intro_p: '公司簡介即將提供。',
  team_h: '我們的團隊',
  team_p: '團隊資訊即將提供。',
  team_ph: '團隊成員——待定',
  team_ph_s: '姓名與職稱待補上。',
  vehicles_h: '我們的車隊與司機',
  vehicles_p: '車輛詳情與實拍照片即將提供。',
  company_h: '公司資訊',
  company_p: '公司全銜、地址及旅行業登記編號待業者提供。',
  how_h: '預約流程',
  s1h: '洽詢',
  s1p: '告訴我們日期、人數，以及想去的地方。',
  s2h: '規劃',
  s2p: '24 小時內提供路線與報價，可依需求調整到滿意為止。',
  s3h: '確認',
  s3p: '確認路線與車型，為您鎖定專屬車輛與司機。',
  s4h: '出發',
  s4p: '司機到飯店接您，整天行程照您的步調走。',
  rev_h: '旅客怎麼說',
  rev_p: '正在蒐集真實旅客評價。這裡只會出現真實評價——絕不造假。',
  faq_h: '常見問題',
  faq1h: '價格是按人頭算，還是按車算？',
  faq1p: '按車計價。只要不超過座位上限，同團所有人共用一個價格。車型有 5、7、10 人座，人數越多，選大車越划算。',
  faq2h: '當天可以臨時更改行程嗎？',
  faq2p: '可以。出發前改，或當天直接跟司機說都行，只要時間來得及。改到其他城市可能要加價，我們會先跟您確認。',
  faq3h: '超時怎麼算？',
  faq3p: '基本服務為 10 小時，超時每小時 ¥5,000（10 人座以下）。深夜 22:00–6:00 加收 ¥2,000。',
  faq4h: '怎麼付款？取消政策是？',
  faq4p: '直接在本站預約，並透過 Stripe 安全刷卡付款。出發前 2 天可免費取消；2 天內取消適用確認單上的條款。',
  contact_h: '洽詢您的行程',
  contact_p: '告訴我們您的計畫，我們將在 24 小時內提供路線與報價。',
  contact_info_h: '聯絡方式',
  info_addr_h: '地址',
  info_addr_p: '待確認。',
  info_mail_h: 'Email',
  info_mail_p: '待確認。',
  info_tel_h: '電話',
  info_tel_p: '待確認。',
  map_ph: '地址確認後將補上地圖。',
  contact_note_h: '直接在本站預約',
  contact_note_p: '可直接在網站預約，並透過 Stripe 安全刷卡付款。若需客製或多日行程，請填寫下方表單告訴我們。',
  f_name: '姓名',
  f_contact: '聯絡方式（WhatsApp / LINE / WeChat）',
  f_date: '日期',
  f_pax: '人數',
  f_route: '服務項目',
  f_vehicle: '車型',
  f_msg: '留言內容',
  v_sedan: '轎車 — 最多 3 位旅客',
  v_alphard: 'Alphard — 最多 6 位旅客',
  v_hiace: 'Hiace — 最多 9 位旅客',
  f_submit: '送出洽詢',
  confirmTitle: '感謝您的聯繫！',
  confirmEnq: '我們已收到您的洽詢，將於 24 小時內回覆。',
  foot1: 'Kansai 私人專車包車 & 客製行程。<br>日本大阪',
  foot2h: '公司資訊',
  foot2: '公司名稱、地址與旅行業登記編號待確認後補上。',
  foot3h: '聯絡方式',
  foot3: '請透過聯絡頁面的表單洽詢。<br>我們將於 24 小時內回覆。',
  copy: '© 2026 OK Travel International. 保留所有權利。',
  hero_kicker: '日本 · 私人專車',
  kicker_routes: '精選路線',
  kicker_services: '服務項目',
  kicker_region: '地區',
  kicker_regions: '服務地區',
  kicker_how: '預約流程',
  kicker_rev: '旅客評價',
  kicker_faq: '常見問題',
  kicker_about: '關於我們',
  kicker_team: '團隊',
  kicker_vehicles: '車隊',
  kicker_company: '公司資訊',
  kicker_contact: '聯絡我們',
  title_home: '首頁 — OK Travel International',
  title_routes: '精選路線 — OK Travel International',
  title_about: '關於我們 — OK Travel International',
  title_contact: '立即洽詢 — OK Travel International',
  pd_back: '← 返回路線',
  pd_ph_main: '主圖占位',
  pd_ph_thumb: '圖片占位',
  pd_intro_h: '簡介',
  pd_intro_tbd: '產品資訊到後補充簡介。',
  pd_itin_h: '行程',
  pd_itin_tbd: '產品資訊到後補充行程。',
  pd_stop_tbd: '詳情待補充',
  pd_duration: '時長',
  pd_group: '人數',
  pd_book_h: '預訂此行程',
  pd_per_vehicle: '按車計價，非按人',
  pd_kansai_charter: '關西包車一日遊',
  pd_kansai_airport: '關西機場接送',
  pd_kansai_multi: '關西多日遊',
  pd_tokyo_charter: '東京包車一日遊',
  pd_tokyo_airport: '東京機場接送',
  pd_tokyo_multi: '東京多日遊',
  title_product: '產品 — OK Travel International',
  pd_intro_37449: '關西地區包車一日遊，專車專導，按車型定價，含一日包車服務。',
  pd_tiers_h: '按車型定價',
  pd_seat5: '5座',
  pd_seat7: '7座',
  pd_seat9: '9座',
  nav_airport: '機場接送',
  title_airport: '機場接送 — OK Travel International',
  ap_h: '機場接送，門到門。',
  ap_p: '選機場和目的地，我們顯示路線和價格，然後你預訂。',
  ap_from_h: '出發地',
  ap_to_h: '目的地',
  ap_from_ph: '搜尋機場…',
  ap_to_ph: '搜尋飯店、車站或地址…',
  ap_flight: '航班編號',
  ap_flight_ph: '例如 NH123（選填）',
  ap_popular: '熱門目的地',
  ap_searching: '搜尋中…',
  ap_noresult: '沒有結果，換個名字試試',
  ap_need_both: '請先選機場和目的地',
  ap_summary_h: '你的接送',
  ap_note: '價格按車算，不是按人算。到達大廳接機已包含。',
  ap_book: '預訂這次接送',
  ap_route_h: '路線',
  ap_dist: '距離',
  ap_dur: '車程',
  ap_time: '時間',
};
I18N.ja = {
  nav_routes: 'ルート',
  nav_about: '私たちについて',
  nav_contact: 'お問い合わせ',
  hero_h: '日本を、自分のペースで。',
  hero_p: '北海道から沖縄まで、日本全国で地元ドライバー付きの貸切専用車。せかされることも、混雑もなし。今日のルートはあなた次第です。',
  hero_cta1: 'ルートを見る',
  hero_cta2: '旅を相談する',
  hero2_kicker: '沖縄 · 期間限定',
  hero2_h: '日本でいちばん早い桜の季節。',
  hero2_p: '春が本州に届く前に、沖縄の丘は濃いピンクに染まります。地元ドライバーの専用車で、一番早い桜を追いかけに行きましょう。',
  hero3_kicker: '空港送迎 · ドア・ツー・ドア',
  hero3_h: '空港からホテルまで、そのまま。',
  hero3_p: '電車も乗り換えも不要。到着ロビーからそのまま専用車へ。地元ドライバーがホテルまでお送りします。',
  hero_note: 'このサイトから直接予約し、Stripeで安全にカード決済できます。',
  home_intro_h: '専用車と地元ドライバー。あなたに合わせて動く一日を。',
  home_intro_p: '私たちはKansaiの小さなチームです。自社の車とドライバーで対応します。乗り合いなし、決まった団体スケジュールもなし。行きたい場所を教えてください。その日に合わせてプランを組み立てます。',
  svc_h: 'サービス内容',
  cat_charter: '日帰り貸切チャーター',
  cat_charter_d: '専用車とドライバーを1日貸切。行きたい場所へ、ご自身のペースで。',
  cat_airport: '空港送迎',
  cat_airport_d: '空港から目的地まで直行。電車の乗り換えも、重い荷物の移動もありません。',
  cat_point: 'スポット間送迎',
  cat_point_d: '都市間やホテル、観光地を結ぶ定額の専用車送迎。',
  cat_multi: '宿泊付き貸切ツアー',
  cat_multi_d: '道中の宿泊も含めた複数日の旅。ご希望に合わせて組み上げます。',
  cat_companion: '同行ガイドサービス',
  cat_companion_d: '地元スタッフが一緒に歩きながら、案内・通訳・写真撮影をお手伝いします。',
  cat_special: '特別プラン',
  cat_special_d: '期間限定の特別プラン。なくなり次第終了です。',
  reg_h: 'エリアから日本をめぐる',
  map_okinawa: '沖縄',
  reg_p: 'ルートはエリア別に分かれています。エリアを選んでルートをご覧ください。詳細と料金は準備中です。',
  reg_mvp_p: 'まずは2つのエリアから——関西と東京。エリアを選ぶとルートをご覧いただけます。ほかのエリアも近日公開予定です。',
  reg_tokyo: '東京',
  reg_tokyo_d: '東京、横浜、日光、箱根。',
  reg_hokkaido: '北海道',
  reg_hokkaido_d: '札幌、小樽、富良野、函館。',
  reg_tohoku: '東北',
  reg_tohoku_d: '仙台、青森、山形、秋田。',
  reg_kanto: '関東',
  reg_kanto_d: '東京、横浜、日光、箱根。',
  reg_chubu: '中部',
  reg_chubu_d: '名古屋、高山、金沢、富士山。',
  reg_kansai: '関西',
  reg_kansai_d: '大阪、京都、奈良、神戸。',
  reg_chugoku: '中国地方',
  reg_chugoku_d: '広島、岡山、鳥取、松江。',
  reg_shikoku: '四国',
  reg_shikoku_d: '高松、松山、徳島、高知。',
  reg_kyushu: '九州・沖縄',
  reg_kyushu_d: '福岡、長崎、熊本、沖縄。',
  spots_h: '主な見どころ',
  trust_list_h: '私たちの特徴',
  t1b: '認可事業者',
  t1s: '緑ナンバー車両',
  t2b: '実車写真',
  t2s: '自社車両・自社ドライバー',
  t3b: '旅行業登録',
  t3s: '登録番号は掲載準備中',
  t4b: '英語対応',
  t4s: '24時間以内に返信',
  t5b: '完全貸切',
  t5s: 'グループ専用・乗り合いなし',
  ph1s: 'Toyota Alphard——当社の主力チャーター車両（実車写真に差し替え予定）。',
  ph2s: '担当ドライバー——プロフェッショナルで地元に精通し、英語対応可（実車写真に差し替え予定）。',
  routes_h: 'ルート一覧',
  routes_p: 'ドライバー付きの貸切専用車。料金は1人あたりではなく1台あたりです。下のエリアからルートを選び、このサイトからそのままカード予約できます。',
  filter_all: 'すべて',
  card_tbd: 'ルート詳細未定',
  card_duration: '所要時間：未定',
  price_tbd: '料金は確認中',
  price_from: '最低',
  routes_note: 'ルートは準備中です。詳細と料金は確定次第ご案内します。',
  bookBtn: '予約する →',
  view_routes: 'ルートを見る →',
  view_all_regions: '全8エリアを見る →',
  about_h: 'OK Travelについて',
  about_p: 'Kansaiの小さな貸切チームです。自社車両、自社ドライバー。ご予約もすべて私たちが直接担当します。',
  about_intro_h: '私たちについて',
  about_intro_p: '会社紹介はオーナーより提供予定。',
  team_h: 'スタッフ紹介',
  team_p: 'チーム情報はオーナーより提供予定。',
  team_ph: 'スタッフ — 未定',
  team_ph_s: '氏名と担当は掲載準備中。',
  vehicles_h: '車両とドライバー',
  vehicles_p: '車両の詳細と実車写真はオーナーより提供予定。',
  company_h: '会社情報',
  company_p: '法人名・所在地・旅行業登録番号はオーナーより提供予定。',
  how_h: 'ご利用の流れ',
  s1h: 'お問い合わせ',
  s1p: '日程、人数、行きたい場所をお知らせください。',
  s2h: 'ご提案',
  s2p: '24時間以内にルートとお見積もりをお送りします。ご希望に合わせて調整できます。',
  s3h: '予約確定',
  s3p: 'ルートと車種が決まれば、専用車とドライバーを手配します。',
  s4h: 'ご出発',
  s4p: 'ドライバーがホテルまでお迎えに上がります。あとはご自身のペースで。',
  rev_h: 'お客様の声',
  rev_p: '実際のご利用者からのレビューを集めています。ここには本物の声だけを掲載します。',
  faq_h: 'よくある質問',
  faq1h: '料金は1人あたりですか？それとも1台あたりですか？',
  faq1p: '1台あたりの料金です。座席数までの人数なら、グループ全員が同じ料金で乗れます。5名・7名・10名乗りがあり、人数が多いほど大きな車の方がお得です。',
  faq2h: '当日の変更はできますか？',
  faq2p: 'はい。ご出発前に変更するか、当日ドライバーに直接お伝えください。時間に余裕があれば対応します。別の都市への変更は追加料金がかかる場合がありますが、その場合は先にお伝えします。',
  faq3h: '時間超過の料金はどうなりますか？',
  faq3p: '基本は10時間です。超過は1時間あたり¥5,000（10名乗り未満）。深夜22:00〜6:00は¥2,000の追加料金がかかります。',
  faq4h: 'お支払いとキャンセルについて教えてください。',
  faq4p: 'このサイトから直接予約し、Stripeで安全にカード決済できます。出発の2日前まで無料キャンセル可。それ以降は予約確定時の条件が適用されます。',
  contact_h: '旅のご相談',
  contact_p: 'ご希望をお聞かせください。24時間以内にルートとお見積もりをお送りします。',
  contact_info_h: 'お問い合わせ',
  info_addr_h: '住所',
  info_addr_p: '確認中。',
  info_mail_h: 'メール',
  info_mail_p: '確認中。',
  info_tel_h: '電話',
  info_tel_p: '確認中。',
  map_ph: '住所が確定次第、地図を掲載します。',
  contact_note_h: 'このサイトから直接予約できます',
  contact_note_p: 'そのままご予約いただき、Stripeで安全にカード決済できます。オーダーメイドや複数日のご旅行は、下のフォームからご相談ください。',
  f_name: 'お名前',
  f_contact: '連絡先（WhatsApp / LINE / WeChat）',
  f_date: '日付',
  f_pax: '人数',
  f_route: 'プラン種別',
  f_vehicle: '車種',
  f_msg: 'メッセージ',
  v_sedan: 'セダン — 最大3名様',
  v_alphard: 'Alphard — 最大6名様',
  v_hiace: 'Hiace — 最大9名様',
  f_submit: '問い合わせを送る',
  confirmTitle: 'ありがとうございます',
  confirmEnq: 'お問い合わせを受け付けました。24時間以内にご返信します。',
  foot1: 'Kansaiの貸切専用車とオーダーメイドツアー。<br>日本・大阪',
  foot2h: '会社情報',
  foot2: '会社名、住所、旅行業登録番号は確定次第掲載します。',
  foot3h: 'お問い合わせ',
  foot3: 'お問い合わせはContactページのフォームから。<br>24時間以内にご返信します。',
  copy: '© 2026 OK Travel International. All rights reserved.',
  hero_kicker: '日本 · 貸切チャーター',
  kicker_routes: 'ルート一覧',
  kicker_services: 'サービス',
  kicker_region: 'エリア',
  kicker_regions: '対応エリア',
  kicker_how: 'ご利用の流れ',
  kicker_rev: 'お客様の声',
  kicker_faq: 'よくある質問',
  kicker_about: '私たちについて',
  kicker_team: 'スタッフ',
  kicker_vehicles: '車両',
  kicker_company: '会社情報',
  kicker_contact: 'お問い合わせ',
  title_home: 'ホーム — OK Travel International',
  title_routes: 'ルート一覧 — OK Travel International',
  title_about: '私たちについて — OK Travel International',
  title_contact: 'お問い合わせ — OK Travel International',
  pd_back: '← ルート一覧に戻る',
  pd_ph_main: 'メイン写真（仮）',
  pd_ph_thumb: '写真（仮）',
  pd_intro_h: '概要',
  pd_intro_tbd: '商品情報が届き次第、紹介文を追加します。',
  pd_itin_h: '行程',
  pd_itin_tbd: '商品情報が届き次第、行程を追加します。',
  pd_stop_tbd: '詳細は後日追加',
  pd_duration: '所要時間',
  pd_group: '人数',
  pd_book_h: 'このツアーを予約',
  pd_per_vehicle: '1台あたりの料金（1名あたりではありません）',
  pd_kansai_charter: '関西日帰りチャーター',
  pd_kansai_airport: '関西空港送迎',
  pd_kansai_multi: '関西周遊ツアー',
  pd_tokyo_charter: '東京日帰りチャーター',
  pd_tokyo_airport: '東京空港送迎',
  pd_tokyo_multi: '東京周遊ツアー',
  title_product: '商品 — OK Travel International',
  pd_intro_37449: '関西エリアの日帰り貸切チャーター。専用車とドライバー付きで、車種別料金。1日貸切サービス込み。',
  pd_tiers_h: '車種別料金',
  pd_seat5: '5人乗り',
  pd_seat7: '7人乗り',
  pd_seat9: '9人乗り',
  nav_airport: '空港送迎',
  title_airport: '空港送迎 — OK Travel International',
  ap_h: '空港送迎、ドアツードア。',
  ap_p: '空港と目的地を選んでください。ルートと料金を表示して、そのまま予約できます。',
  ap_from_h: '出発地',
  ap_to_h: '目的地',
  ap_from_ph: '空港を検索…',
  ap_to_ph: 'ホテル・駅・住所を検索…',
  ap_flight: '便名',
  ap_flight_ph: '例：NH123（任意）',
  ap_popular: '人気の目的地',
  ap_searching: '検索中…',
  ap_noresult: '見つかりませんでした。別の名前でお試しください',
  ap_need_both: '空港と目的地を先に選んでください',
  ap_summary_h: '送迎内容',
  ap_note: '料金は1台あたり（人数制ではありません）。到着ロビーでのお出迎え込み。',
  ap_book: 'この送迎を予約する',
  ap_route_h: 'ルート',
  ap_dist: '距離',
  ap_dur: '所要時間',
  ap_time: '時間',
};
I18N.ko = {
  nav_routes: '코스',
  nav_about: '소개',
  nav_contact: '문의',
  hero_h: '일본, 내 속도로.',
  hero_p: '홋카이도부터 오키나와까지, 일본 전역에서 현지 기사님과 함께하는 프라이빗 차량 대절. 서두를 필요도, 붐비는 곳도 없습니다. 오늘 하루는 당신의 코스입니다.',
  hero_cta1: '코스 보기',
  hero_cta2: '여행 계획하기',
  hero2_kicker: '오키나와 · 시즌 한정',
  hero2_h: '일본에서 가장 먼저 찾아오는 벚꽃 시즌.',
  hero2_p: '봄이 본토에 닿기 전, 오키나와의 언덕은 진한 분홍빛으로 물듭니다. 현지 기사님과 함께 전용 차량으로 가장 이른 벚꽃을 만나러 가세요.',
  hero3_kicker: '공항 픽업 · 도어 투 도어',
  hero3_h: '공항에서 호텔까지, 그대로.',
  hero3_p: '기차도, 환승도 없습니다. 도착장에서 바로 전용 차량에 올라타면, 현지 기사님이 호텔까지 모셔다 드립니다.',
  hero_note: '이 사이트에서 바로 예약하고 Stripe로 안전하게 카드 결제하세요.',
  home_intro_h: '전용 차량, 현지 기사님, 그리고 당신에게 맞춰지는 하루.',
  home_intro_p: '저희는 Kansai의 작은 팀으로, 직접 보유한 차량과 소속 기사님과 함께합니다. 합승도, 정해진 단체 일정도 없습니다. 가고 싶은 곳을 알려주시면, 그에 맞춰 하루를 만들어 드립니다.',
  svc_h: '제공 서비스',
  cat_charter: '일일 차량 대절',
  cat_charter_d: '하루 동안 전용 차량과 기사님이 함께합니다. 원하는 곳을 내 페이스대로 둘러보세요.',
  cat_airport: '공항 픽업·샌딩',
  cat_airport_d: '공항에서 숙소 문 앞까지 바로 모셔다 드립니다. 기차 환승도, 무거운 짐 걱정도 없습니다.',
  cat_point: '구간 이동',
  cat_point_d: '도시, 호텔, 주요 명소를 잇는 정해진 구간 전용 차량 이동입니다.',
  cat_multi: '다일 맞춤 투어',
  cat_multi_d: '숙박이 포함된 여러 날의 여정, 원하시는 대로 맞춰 드립니다.',
  cat_companion: '동행 서비스',
  cat_companion_d: '현지 동행자가 함께 걸으며 길 안내, 통역, 사진 촬영까지 도와드립니다.',
  cat_special: '특가 상품',
  cat_special_d: '기간 한정 특가입니다. 마감되면 종료됩니다.',
  reg_h: '지역별로 일본 둘러보기',
  map_okinawa: '오키나와',
  reg_p: '코스는 지역별로 나뉩니다. 지역을 선택하면 코스를 볼 수 있습니다. 상세 일정과 요금은 준비 중입니다.',
  reg_mvp_p: '지금은 두 지역부터 — 간사이와 도쿄. 하나를 선택하면 코스를 볼 수 있습니다. 다른 지역도 곧 추가됩니다.',
  reg_tokyo: '도쿄',
  reg_tokyo_d: '도쿄, 요코하마, 닛코, 하코네.',
  reg_hokkaido: '홋카이도',
  reg_hokkaido_d: '삿포로, 오타루, 후라노, 하코다테.',
  reg_tohoku: '도호쿠',
  reg_tohoku_d: '센다이, 아오모리, 야마가타, 아키타.',
  reg_kanto: '간토',
  reg_kanto_d: '도쿄, 요코하마, 닛코, 하코네.',
  reg_chubu: '주부',
  reg_chubu_d: '나고야, 다카야마, 가나자와, 후지산.',
  reg_kansai: '간사이',
  reg_kansai_d: '오사카, 교토, 나라, 고베.',
  reg_chugoku: '주고쿠',
  reg_chugoku_d: '히로시마, 오카야마, 돗토리, 마쓰에.',
  reg_shikoku: '시코쿠',
  reg_shikoku_d: '다카마쓰, 마쓰야마, 도쿠시마, 고치.',
  reg_kyushu: '규슈·오키나와',
  reg_kyushu_d: '후쿠오카, 나가사키, 구마모토, 오키나와.',
  spots_h: '주요 명소',
  trust_list_h: '우리의 약속',
  t1b: '정식 인가 업체',
  t1s: '정식 녹색 번호판 차량',
  t2b: '실제 사진',
  t2s: '직영 차량 및 소속 기사님',
  t3b: '여행업 등록',
  t3s: '등록번호 추후 기재',
  t4b: '영어 지원',
  t4s: '24시간 이내 답변',
  t5b: '단독 투어',
  t5s: '우리 일행만 이용, 합승 없음',
  ph1s: 'Toyota Alphard — 저희의 주력 대절 차량입니다(실제 사진으로 교체 예정).',
  ph2s: '담당 기사님 — 전문적이고 현지 사정에 밝으며 영어 가능(실제 사진으로 교체 예정).',
  routes_h: '코스 안내',
  routes_p: '기사님 포함 전용 차량입니다. 요금은 1인 기준이 아닌 차량 1대 기준입니다. 아래에서 지역을 선택해 코스를 확인하고, 사이트에서 바로 카드로 예약하세요.',
  filter_all: '전체',
  card_tbd: '상세 일정 미정',
  card_duration: '소요 시간: 미정',
  price_tbd: '요금 확인 중',
  price_from: '최저',
  routes_note: '코스를 준비 중입니다. 상세 일정과 요금은 추후 확정됩니다.',
  bookBtn: '예약하기 →',
  view_routes: '코스 보기 →',
  view_all_regions: '전체 8개 지역 보기 →',
  about_h: 'OK Travel 소개',
  about_p: 'Kansai 지역의 작은 프라이빗 차량 팀입니다. 직접 보유한 차량, 소속 기사님, 그리고 예약까지 직접 책임집니다.',
  about_intro_h: '우리는 누구인가요',
  about_intro_p: '회사 소개는 운영자 제공 예정입니다.',
  team_h: '팀 소개',
  team_p: '팀 정보는 운영자 제공 예정입니다.',
  team_ph: '팀원 — 미정',
  team_ph_s: '이름 및 직책 추후 기재.',
  vehicles_h: '차량 및 기사님',
  vehicles_p: '차량 상세 정보와 실제 사진은 운영자 제공 예정입니다.',
  company_h: '회사 정보',
  company_p: '법인명, 주소 및 여행업 등록번호는 운영자 제공 예정입니다.',
  how_h: '이용 방법',
  s1h: '문의',
  s1p: '날짜, 인원, 가고 싶은 곳을 알려주세요.',
  s2h: '일정 제안',
  s2p: '24시간 안에 코스와 견적을 보내드립니다. 마음에 들 때까지 조정해 보세요.',
  s3h: '예약 확정',
  s3p: '코스와 차량을 확정하면 전담 차량과 기사님이 배정됩니다.',
  s4h: '여행 시작',
  s4p: '기사님이 호텔로 모시러 갑니다. 하루 일정은 원하시는 대로 진행됩니다.',
  rev_h: '이용객 후기',
  rev_p: '실제 이용객 후기를 모으고 있습니다. 이곳에는 진짜 후기만 올립니다.',
  faq_h: '자주 묻는 질문',
  faq1h: '요금은 1인 기준인가요, 차량 1대 기준인가요?',
  faq1p: '차량 1대 기준 요금입니다. 좌석 수 내에서 일행 전원이 같은 요금으로 이용합니다. 5인, 7인, 10인 차량이 있으며, 인원이 많을수록 큰 차량이 더 유리합니다.',
  faq2h: '당일에 일정을 바꿀 수 있나요?',
  faq2p: '네. 출발 전에 바꾸거나, 당일 기사님께 말씀해 주세요. 시간만 된다면 가능합니다. 다른 도시로 바꾸면 추가 요금이 있을 수 있으며, 미리 알려드립니다.',
  faq3h: '초과 시간은 어떻게 되나요?',
  faq3p: '기본 이용 시간은 10시간입니다. 초과 시 시간당 ¥5,000입니다(10인승 미만). 심야 22:00~6:00에는 ¥2,000이 추가됩니다.',
  faq4h: '결제는 어떻게 하나요? 취소 규정은요?',
  faq4p: '이 사이트에서 바로 예약하고 Stripe로 안전하게 카드 결제하세요. 출발 2일 전까지 무료 취소 가능하며, 2일 이내에는 예약 확정 시 안내된 조건이 적용됩니다.',
  contact_h: '여행 문의하기',
  contact_p: '여행 계획을 알려주세요. 24시간 안에 코스와 견적을 보내드립니다.',
  contact_info_h: '연락처',
  info_addr_h: '주소',
  info_addr_p: '확인 중입니다.',
  info_mail_h: '이메일',
  info_mail_p: '확인 중입니다.',
  info_tel_h: '전화',
  info_tel_p: '확인 중입니다.',
  map_ph: '주소가 확정되면 지도를 추가할 예정입니다.',
  contact_note_h: '사이트에서 바로 예약하세요',
  contact_note_p: '여기에서 바로 예약하고 Stripe로 안전하게 카드 결제하세요. 맞춤 일정이나 다일 여행은 아래 양식으로 알려주세요.',
  f_name: '이름',
  f_contact: '연락처 (WhatsApp / LINE / WeChat)',
  f_date: '날짜',
  f_pax: '인원',
  f_route: '서비스 선택',
  f_vehicle: '차량',
  f_msg: '메시지',
  v_sedan: '세단 — 최대 3인',
  v_alphard: 'Alphard — 최대 6인',
  v_hiace: 'Hiace — 최대 9인',
  f_submit: '문의 보내기',
  confirmTitle: '감사합니다!',
  confirmEnq: '문의가 접수되었습니다. 24시간 이내에 답변드리겠습니다.',
  foot1: 'Kansai 프라이빗 차량 대절 및 맞춤 투어.<br>일본 오사카',
  foot2h: '회사',
  foot2: '회사명, 주소, 여행업 등록번호는 확정 후 추가 예정입니다.',
  foot3h: '연락처',
  foot3: '문의는 Contact 페이지의 양식을 이용해 주세요.<br>24시간 이내에 답변드립니다.',
  copy: '© 2026 OK Travel International. All rights reserved.',
  hero_kicker: '일본 · 프라이빗 차량 대절',
  kicker_routes: '코스',
  kicker_services: '서비스',
  kicker_region: '지역',
  kicker_regions: '서비스 지역',
  kicker_how: '이용 방법',
  kicker_rev: '이용 후기',
  kicker_faq: '자주 묻는 질문',
  kicker_about: '소개',
  kicker_team: '팀',
  kicker_vehicles: '차량',
  kicker_company: '회사',
  kicker_contact: '문의',
  title_home: '홈 — OK Travel International',
  title_routes: '코스 안내 — OK Travel International',
  title_about: '소개 — OK Travel International',
  title_contact: '문의하기 — OK Travel International',
  pd_back: '← 루트로 돌아가기',
  pd_ph_main: '메인 사진 (임시)',
  pd_ph_thumb: '사진 (임시)',
  pd_intro_h: '소개',
  pd_intro_tbd: '상품 정보가 도착하면 소개를 추가합니다.',
  pd_itin_h: '일정',
  pd_itin_tbd: '상품 정보가 도착하면 일정을 추가합니다.',
  pd_stop_tbd: '상세 내용 추가 예정',
  pd_duration: '소요 시간',
  pd_group: '인원',
  pd_book_h: '이 여행 예약하기',
  pd_per_vehicle: '차량당 요금 (인당 아님)',
  pd_kansai_charter: '간사이 당일 전세',
  pd_kansai_airport: '간사이 공항 이동',
  pd_kansai_multi: '간사이 며칠 여행',
  pd_tokyo_charter: '도쿄 당일 전세',
  pd_tokyo_airport: '도쿄 공항 이동',
  pd_tokyo_multi: '도쿄 며칠 여행',
  title_product: '상품 — OK Travel International',
  pd_intro_37449: '간사이 지역 당일 전세. 전용 차량과 기사 포함, 차종별 요금, 하루 전세 서비스 포함.',
  pd_tiers_h: '차종별 요금',
  pd_seat5: '5인승',
  pd_seat7: '7인승',
  pd_seat9: '9인승',
  nav_airport: '공항 픽업',
  title_airport: '공항 픽업 — OK Travel International',
  ap_h: '공항 픽업, 문 앞에서 문 앞까지.',
  ap_p: '공항과 목적지를 선택하세요. 경로와 요금을 보여드리고 바로 예약할 수 있습니다.',
  ap_from_h: '출발지',
  ap_to_h: '목적지',
  ap_from_ph: '공항 검색…',
  ap_to_ph: '호텔, 역, 주소 검색…',
  ap_flight: '항공편명',
  ap_flight_ph: '예: NH123 (선택 사항)',
  ap_popular: '인기 목적지',
  ap_searching: '검색 중…',
  ap_noresult: '결과가 없습니다. 다른 이름으로 시도해 보세요',
  ap_need_both: '공항과 목적지를 먼저 선택하세요',
  ap_summary_h: '예약 내용',
  ap_note: '요금은 차량 기준이며 인원 기준이 아닙니다. 도착 로비 미팅 포함。',
  ap_book: '이 픽업 예약하기',
  ap_route_h: '경로',
  ap_dist: '거리',
  ap_dur: '소요 시간',
  ap_time: '시간',
};
I18N.fr = {
  nav_routes: 'Itinéraires',
  nav_about: 'À propos',
  nav_contact: 'Demander un devis',
  hero_h: 'Le Japon, à votre rythme.',
  hero_p: 'Location de voiture privée avec chauffeur local partout au Japon, de Hokkaido à Okinawa. Sans courir, sans foules — votre journée, votre itinéraire.',
  hero_cta1: 'Voir les itinéraires',
  hero_cta2: 'Préparer mon voyage',
  hero2_kicker: 'OKINAWA · ÉVASION SAISONNIÈRE',
  hero2_h: 'La première saison des cerisiers en fleurs au Japon.',
  hero2_p: 'Avant que le printemps n\'atteigne l\'archipel principal, les collines d\'Okinawa se teintent de rose profond. Partez à la recherche des premières fleurs en voiture privée avec notre chauffeur local.',
  hero3_kicker: 'TRANSFERTS AÉROPORT · PORTE-À-PORTE',
  hero3_h: 'De l\'arrivée à votre hôtel, sans effort.',
  hero3_p: 'Pas de trains, pas de correspondances. Montez directement dans une voiture privée à la sortie de l\'avion, avec notre chauffeur local.',
  hero_note: 'Réservez directement sur ce site et payez par carte en toute sécurité via Stripe.',
  home_intro_h: 'Une voiture privée, un chauffeur local, et une journée qui s\'adapte à vous.',
  home_intro_p: 'Nous sommes une petite équipe de Kansai, avec nos propres véhicules et chauffeurs. Pas de trajets partagés, pas d\'horaire de groupe imposé — dites-nous où vous voulez aller, et nous construisons la journée autour de vous.',
  svc_h: 'Nos services',
  cat_charter: 'Excursions à la journée',
  cat_charter_d: 'Voiture et chauffeur privés pour la journée — allez où vous voulez, à votre rythme.',
  cat_airport: 'Transferts aéroport',
  cat_airport_d: 'Prise en charge porte-à-porte. Pas de trains, pas de valises à porter.',
  cat_point: 'Transferts point à point',
  cat_point_d: 'Trajets directs entre villes, hôtels et sites touristiques.',
  cat_multi: 'Circuits sur plusieurs jours',
  cat_multi_d: 'Des voyages sur plusieurs jours avec étapes, construits sur mesure.',
  cat_companion: 'Accompagnateur local',
  cat_companion_d: 'Un accompagnateur sur place pour vous guider, traduire et prendre vos photos.',
  cat_special: 'Offres spéciales',
  cat_special_d: 'Offres limitées — une fois parties, elles ne reviennent pas.',
  reg_h: 'Explorez le Japon par région',
  map_okinawa: 'Okinawa',
  reg_p: 'Les itinéraires sont classés par région. Choisissez une région pour voir ses itinéraires — détails et tarifs en préparation.',
  reg_mvp_p: 'Pour l\'instant, deux régions — Kansai et Tokyo. Choisissez-en une pour voir ses itinéraires. D\'autres régions arrivent bientôt.',
  reg_tokyo: 'Tokyo',
  reg_tokyo_d: 'Tokyo, Yokohama, Nikko, Hakone.',
  reg_hokkaido: 'Hokkaido',
  reg_hokkaido_d: 'Sapporo, Otaru, Furano, Hakodate.',
  reg_tohoku: 'Tohoku',
  reg_tohoku_d: 'Sendai, Aomori, Yamagata, Akita.',
  reg_kanto: 'Kanto',
  reg_kanto_d: 'Tokyo, Yokohama, Nikko, Hakone.',
  reg_chubu: 'Chubu',
  reg_chubu_d: 'Nagoya, Takayama, Kanazawa, mont Fuji.',
  reg_kansai: 'Kansai',
  reg_kansai_d: 'Osaka, Kyoto, Nara, Kobe.',
  reg_chugoku: 'Chugoku',
  reg_chugoku_d: 'Hiroshima, Okayama, Tottori, Matsue.',
  reg_shikoku: 'Shikoku',
  reg_shikoku_d: 'Takamatsu, Matsuyama, Tokushima, Kochi.',
  reg_kyushu: 'Kyushu et Okinawa',
  reg_kyushu_d: 'Fukuoka, Nagasaki, Kumamoto, Okinawa.',
  spots_h: 'Incontournables',
  trust_list_h: 'Ce que nous offrons',
  t1b: 'Opérateur agréé',
  t1s: 'Véhicules à plaque verte',
  t2b: 'Vraies photos',
  t2s: 'Nos propres voitures et chauffeurs',
  t3b: 'Immatriculation tourisme',
  t3s: 'Numéro d\'immatriculation à venir',
  t4b: 'Support en anglais',
  t4s: 'Réponse sous 24 heures',
  t5b: '100 % privé',
  t5s: 'Votre groupe uniquement, sans partage',
  ph1s: 'Toyota Alphard — notre véhicule principal (photo à remplacer par de vraies photos).',
  ph2s: 'Votre chauffeur — professionnel, local, anglophone (photo à remplacer par de vraies photos).',
  routes_h: 'Itinéraires',
  routes_p: 'Voiture privée avec chauffeur inclus. Les tarifs sont par véhicule, pas par personne. Choisissez une région ci-dessous, puis réservez et payez par carte directement ici.',
  filter_all: 'Tout',
  card_tbd: 'Itinéraire à définir',
  card_duration: 'Durée : à définir',
  price_tbd: 'Tarif à confirmer',
  price_from: 'Dès',
  routes_note: 'Nos itinéraires sont en préparation — détails et tarifs à confirmer.',
  bookBtn: 'Réserver →',
  view_routes: 'Voir les itinéraires →',
  view_all_regions: 'Voir les 8 régions →',
  about_h: 'À propos d\'OK Travel',
  about_p: 'Une petite équipe de chauffeurs privés dans le Kansai. Nos voitures, nos chauffeurs, notre nom sur la réservation.',
  about_intro_h: 'Qui nous sommes',
  about_intro_p: 'Présentation de l\'entreprise à fournir par le propriétaire.',
  team_h: 'Notre équipe',
  team_p: 'Informations sur l\'équipe à fournir par le propriétaire.',
  team_ph: 'Membre de l\'équipe — à définir',
  team_ph_s: 'Nom et fonction à ajouter.',
  vehicles_h: 'Nos véhicules et chauffeurs',
  vehicles_p: 'Détails des véhicules et vraies photos à fournir par le propriétaire.',
  company_h: 'Informations légales',
  company_p: 'Raison sociale, adresse et numéro d\'immatriculation à fournir par le propriétaire.',
  how_h: 'Comment ça marche',
  s1h: 'Demande',
  s1p: 'Indiquez-nous la date, le nombre de personnes et vos envies.',
  s2h: 'Proposition',
  s2p: 'Sous 24 heures, vous recevez un itinéraire et un tarif. Ajustez-le jusqu\'à ce qu\'il vous convienne.',
  s3h: 'Confirmation',
  s3p: 'Validez l\'itinéraire et le véhicule. Votre voiture et votre chauffeur sont réservés.',
  s4h: 'Départ',
  s4p: 'Votre chauffeur vous retrouve à l\'hôtel. La journée suit votre rythme.',
  rev_h: 'Ce que disent nos voyageurs',
  rev_p: 'Nous collectons de vrais avis clients. Seuls des avis authentiques apparaîtront ici — rien d\'inventé.',
  faq_h: 'Questions fréquentes',
  faq1h: 'Le tarif est-il par personne ou par véhicule ?',
  faq1p: 'Par véhicule. Un seul tarif pour tout votre groupe, jusqu\'au nombre de places. Nos voitures ont 5, 7 ou 10 places — plus le groupe est grand, plus une grande voiture est rentable.',
  faq2h: 'Peut-on changer le programme le jour même ?',
  faq2p: 'Oui. Modifiez-le avant le départ, ou dites-le au chauffeur le jour même, si le temps le permet. Changer de ville peut entraîner un supplément, et nous vous le dirons d\'abord.',
  faq3h: 'Comment fonctionne le temps supplémentaire ?',
  faq3p: 'La prestation standard est de 10 heures. Les heures supplémentaires sont à ¥5 000 par heure (moins de 10 places). La nuit, de 22h à 6h, ajoute ¥2 000.',
  faq4h: 'Comment payer ? Quelle est la politique d\'annulation ?',
  faq4p: 'Réservez directement sur ce site et payez par carte en toute sécurité via Stripe. Annulation gratuite jusqu\'à 2 jours avant le départ ; en deçà de 2 jours, les conditions de confirmation s\'appliquent.',
  contact_h: 'Parlez-nous de votre voyage',
  contact_p: 'Expliquez-nous votre projet. Nous répondons sous 24 heures avec un itinéraire et un tarif.',
  contact_info_h: 'Contact',
  info_addr_h: 'Adresse',
  info_addr_p: 'À confirmer.',
  info_mail_h: 'E-mail',
  info_mail_p: 'À confirmer.',
  info_tel_h: 'Téléphone',
  info_tel_p: 'À confirmer.',
  map_ph: 'La carte sera ajoutée une fois l\'adresse confirmée.',
  contact_note_h: 'Réservez directement sur ce site',
  contact_note_p: 'Réservez ici et payez par carte en toute sécurité via Stripe. Pour un trajet sur mesure ou sur plusieurs jours, utilisez le formulaire ci-dessous.',
  f_name: 'Nom',
  f_contact: 'Contact (WhatsApp / LINE / WeChat)',
  f_date: 'Date',
  f_pax: 'Passagers',
  f_route: 'Catégorie',
  f_vehicle: 'Véhicule',
  f_msg: 'Message',
  v_sedan: 'Berline — jusqu\'à 3 passagers',
  v_alphard: 'Alphard — jusqu\'à 6 passagers',
  v_hiace: 'Hiace — jusqu\'à 9 passagers',
  f_submit: 'Envoyer',
  confirmTitle: 'Merci !',
  confirmEnq: 'Nous avons bien reçu votre demande et vous répondrons sous 24 heures.',
  foot1: 'Location de voiture privée avec chauffeur et circuits sur mesure à Kansai.<br>Osaka, Japon',
  foot2h: 'Société',
  foot2: 'Raison sociale, adresse et numéro d\'immatriculation à ajouter une fois confirmés.',
  foot3h: 'Contact',
  foot3: 'Pour toute question, utilisez le formulaire de la page Contact.<br>Nous répondons sous 24 heures.',
  copy: '© 2026 OK Travel International. Tous droits réservés.',
  hero_kicker: 'JAPON · LOCATION PRIVÉE',
  kicker_routes: 'ITINÉRAIRES',
  kicker_services: 'SERVICES',
  kicker_region: 'RÉGION',
  kicker_regions: 'RÉGIONS',
  kicker_how: 'COMMENT ÇA MARCHE',
  kicker_rev: 'AVIS',
  kicker_faq: 'FAQ',
  kicker_about: 'À PROPOS',
  kicker_team: 'ÉQUIPE',
  kicker_vehicles: 'VÉHICULES',
  kicker_company: 'SOCIÉTÉ',
  kicker_contact: 'CONTACT',
  title_home: 'Accueil — OK Travel International',
  title_routes: 'Itinéraires — OK Travel International',
  title_about: 'À propos — OK Travel International',
  title_contact: 'Demander un devis — OK Travel International',
  pd_back: '← Retour aux itinéraires',
  pd_ph_main: 'Photo principale — emplacement réservé',
  pd_ph_thumb: 'Photo — emplacement réservé',
  pd_intro_h: 'Présentation',
  pd_intro_tbd: 'Le texte de présentation sera ajouté dès réception des détails du produit.',
  pd_itin_h: 'Itinéraire',
  pd_itin_tbd: 'L’itinéraire sera ajouté dès réception des détails du produit.',
  pd_stop_tbd: 'Détails à venir',
  pd_duration: 'Durée',
  pd_group: 'Participants',
  pd_book_h: 'Réserver ce voyage',
  pd_per_vehicle: 'Par véhicule, non par personne',
  pd_kansai_charter: 'Charter d’une journée au Kansai',
  pd_kansai_airport: 'Transfert aéroport du Kansai',
  pd_kansai_multi: 'Circuit de plusieurs jours au Kansai',
  pd_tokyo_charter: 'Charter d’une journée à Tokyo',
  pd_tokyo_airport: 'Transfert aéroport de Tokyo',
  pd_tokyo_multi: 'Circuit de plusieurs jours à Tokyo',
  title_product: 'Produit — OK Travel International',
  pd_intro_37449: 'Charter privé d’une journée dans le Kansai, avec voiture et chauffeur dédiés. Tarif selon le type de véhicule, journée complète incluse.',
  pd_tiers_h: 'Tarif par véhicule',
  pd_seat5: '5 places',
  pd_seat7: '7 places',
  pd_seat9: '9 places',
  nav_airport: 'Transferts aéroport',
  title_airport: 'Transferts aéroport — OK Travel International',
  ap_h: 'Transferts aéroport, de porte à porte.',
  ap_p: 'Choisissez votre aéroport et votre destination. Nous affichons l’itinéraire et le prix, puis vous réservez.',
  ap_from_h: 'Départ',
  ap_to_h: 'Destination',
  ap_from_ph: 'Rechercher un aéroport…',
  ap_to_ph: 'Rechercher un hôtel, une gare ou une adresse…',
  ap_flight: 'Numéro de vol',
  ap_flight_ph: 'ex. NH123 (facultatif)',
  ap_popular: 'Destinations populaires',
  ap_searching: 'Recherche…',
  ap_noresult: 'Aucun résultat — essayez un autre nom',
  ap_need_both: 'Choisissez d’abord un aéroport et une destination',
  ap_summary_h: 'Votre transfert',
  ap_note: 'Prix par véhicule, pas par personne. Accueil à l’arrivée inclus.',
  ap_book: 'Réserver ce transfert',
  ap_route_h: 'Itinéraire',
  ap_dist: 'Distance',
  ap_dur: 'Durée du trajet',
  ap_time: 'Heure',
};
I18N.de = {
  nav_routes: 'Routen',
  nav_about: 'Über uns',
  nav_contact: 'Anfragen',
  hero_h: 'Japan in Ihrem eigenen Tempo.',
  hero_p: 'Privater Chauffeurservice mit Fahrer vor Ort in ganz Japan, von Hokkaido bis Okinawa. Kein Hetzen, keine Menschenmassen – Ihr Tag, Ihre Route.',
  hero_cta1: 'Routen ansehen',
  hero_cta2: 'Meine Reise planen',
  hero2_kicker: 'OKINAWA · SAISONALES ENTFLIEHEN',
  hero2_h: 'Japans erste Kirschblütensaison.',
  hero2_p: 'Bevor der Frühling das Festland erreicht, färben sich Okinawas Hügel tiefrosa. Fahren Sie mit unserem Fahrer im privaten Auto zu den frühesten Blüten.',
  hero3_kicker: 'FLUGHAFENTRANSFER · VON TÜR ZU TÜR',
  hero3_h: 'Vom Flughafen bis ins Hotel – ganz entspannt.',
  hero3_p: 'Keine Züge, kein Umsteigen. Direkt nach der Ankunft ins private Auto steigen, mit unserem Fahrer vor Ort.',
  hero_note: 'Buchen Sie direkt auf dieser Seite und zahlen Sie sicher per Karte über Stripe.',
  home_intro_h: 'Ein privates Auto, ein Fahrer vor Ort und ein Tag, der sich nach Ihnen richtet.',
  home_intro_p: 'Wir sind ein kleines Team aus Kansai mit eigenen Fahrzeugen und Fahrern. Keine geteilten Fahrten, kein fester Gruppenplan – sagen Sie uns, wohin Sie möchten, und wir bauen den Tag um Sie herum.',
  svc_h: 'Was wir anbieten',
  cat_charter: 'Tagescharter',
  cat_charter_d: 'Privates Auto mit Fahrer für den ganzen Tag – wohin Sie wollen, in Ihrem Tempo.',
  cat_airport: 'Flughafentransfer',
  cat_airport_d: 'Direkt vom Flughafen bis vor die Tür. Kein Umsteigen, kein Kofferschleppen.',
  cat_point: 'Punkt-zu-Punkt-Transfer',
  cat_point_d: 'Feste Direktfahrten zwischen Städten, Hotels und Sehenswürdigkeiten.',
  cat_multi: 'Mehrtägige Touren',
  cat_multi_d: 'Mehrtägige Reisen mit Übernachtungen unterwegs – genau nach Ihren Wünschen.',
  cat_companion: 'Begleitservice',
  cat_companion_d: 'Ein ortskundiger Begleiter an Ihrer Seite – für Tipps, Übersetzen und Fotos.',
  cat_special: 'Angebote',
  cat_special_d: 'Zeitlich begrenzte Angebote – wenn weg, dann weg.',
  reg_h: 'Japan nach Regionen entdecken',
  map_okinawa: 'Okinawa',
  reg_p: 'Die Routen sind nach Regionen sortiert. Wählen Sie eine Region, um ihre Routen zu sehen – Details und Preise sind in Vorbereitung.',
  reg_mvp_p: 'Erst einmal zwei Regionen – Kansai und Tokyo. Wählen Sie eine aus, um die Routen zu sehen. Weitere Regionen folgen bald.',
  reg_tokyo: 'Tokyo',
  reg_tokyo_d: 'Tokyo, Yokohama, Nikko, Hakone.',
  reg_hokkaido: 'Hokkaido',
  reg_hokkaido_d: 'Sapporo, Otaru, Furano, Hakodate.',
  reg_tohoku: 'Tohoku',
  reg_tohoku_d: 'Sendai, Aomori, Yamagata, Akita.',
  reg_kanto: 'Kanto',
  reg_kanto_d: 'Tokyo, Yokohama, Nikko, Hakone.',
  reg_chubu: 'Chubu',
  reg_chubu_d: 'Nagoya, Takayama, Kanazawa, Fuji.',
  reg_kansai: 'Kansai',
  reg_kansai_d: 'Osaka, Kyoto, Nara, Kobe.',
  reg_chugoku: 'Chugoku',
  reg_chugoku_d: 'Hiroshima, Okayama, Tottori, Matsue.',
  reg_shikoku: 'Shikoku',
  reg_shikoku_d: 'Takamatsu, Matsuyama, Tokushima, Kochi.',
  reg_kyushu: 'Kyushu & Okinawa',
  reg_kyushu_d: 'Fukuoka, Nagasaki, Kumamoto, Okinawa.',
  spots_h: 'Bekannte Ziele',
  trust_list_h: 'Was Sie erwartet',
  t1b: 'Lizenziert',
  t1s: 'Fahrzeuge mit grünem Kennzeichen',
  t2b: 'Echte Fotos',
  t2s: 'Eigene Fahrzeuge & Fahrer',
  t3b: 'Reiseregistrierung',
  t3s: 'Registrierungsnr. folgt',
  t4b: 'Support auf Englisch',
  t4s: 'Antwort binnen 24 Stunden',
  t5b: 'Nur privat',
  t5s: 'Nur Ihre Gruppe – keine geteilten Fahrten',
  ph1s: 'Toyota Alphard – unser Hauptfahrzeug für Charterfahrten (Foto wird durch echte Fotos ersetzt).',
  ph2s: 'Ihr Fahrer – professionell, ortskundig, englischsprachig (Foto wird durch echte Fotos ersetzt).',
  routes_h: 'Routen',
  routes_p: 'Privates Auto inklusive Fahrer. Die Preise gelten pro Fahrzeug, nicht pro Person. Wählen Sie unten eine Region aus und buchen Sie direkt hier per Karte.',
  filter_all: 'Alle',
  card_tbd: 'Route noch offen',
  card_duration: 'Dauer: offen',
  price_tbd: 'Preis auf Anfrage',
  price_from: 'Ab',
  routes_note: 'Die Routen sind in Vorbereitung – Details und Preise folgen.',
  bookBtn: 'Buchen →',
  view_routes: 'Routen ansehen →',
  view_all_regions: 'Alle 8 Regionen ansehen →',
  about_h: 'Über OK Travel',
  about_p: 'Ein kleines Chauffeur-Team in Kansai. Unsere Fahrzeuge, unsere Fahrer, unser Name auf Ihrer Buchung.',
  about_intro_h: 'Wer wir sind',
  about_intro_p: 'Unternehmensvorstellung wird vom Inhaber ergänzt.',
  team_h: 'Unser Team',
  team_p: 'Teaminformationen werden vom Inhaber ergänzt.',
  team_ph: 'Teammitglied – offen',
  team_ph_s: 'Name und Rolle folgen.',
  vehicles_h: 'Unsere Fahrzeuge & Fahrer',
  vehicles_p: 'Fahrzeugdetails und echte Fotos werden vom Inhaber ergänzt.',
  company_h: 'Unternehmensdaten',
  company_p: 'Firmenname, Adresse und Registrierungsnummer werden vom Inhaber ergänzt.',
  how_h: 'So funktioniert\'s',
  s1h: 'Anfragen',
  s1p: 'Nennen Sie uns Datum, Personenzahl und Ihre Wunschziele.',
  s2h: 'Planung',
  s2p: 'Innerhalb von 24 Stunden erhalten Sie Route und Preis. Wir passen alles an, bis es stimmt.',
  s3h: 'Bestätigen',
  s3p: 'Bestätigen Sie Route und Fahrzeug – Auto und Fahrer sind fest für Sie reserviert.',
  s4h: 'Losfahren',
  s4p: 'Ihr Fahrer holt Sie am Hotel ab. Der Tag läuft ganz nach Ihrem Zeitplan.',
  rev_h: 'Was unsere Gäste sagen',
  rev_p: 'Wir sammeln echte Gästebewertungen. Hier erscheinen nur echte Bewertungen – nichts Erfundenes.',
  faq_h: 'Häufige Fragen',
  faq1h: 'Gilt der Preis pro Person oder pro Fahrzeug?',
  faq1p: 'Pro Fahrzeug. Ein Preis gilt für die ganze Gruppe bis zur Sitzplatzanzahl. Wir haben 5-, 7- und 10-Sitzer – je größer die Gruppe, desto mehr lohnt sich ein größeres Auto.',
  faq2h: 'Können wir den Plan am Tag selbst noch ändern?',
  faq2p: 'Ja. Ändern Sie ihn vor der Reise oder sagen Sie es dem Fahrer am Tag selbst – solange die Zeit reicht. Ein Wechsel in eine andere Stadt kann extra kosten, das sagen wir Ihnen vorher.',
  faq3h: 'Wie funktioniert die Überzeit?',
  faq3p: 'Standard sind 10 Stunden. Überstunden kosten ¥5.000 pro Stunde (unter 10 Sitzen). Nachts von 22:00 bis 6:00 Uhr kommen ¥2.000 dazu.',
  faq4h: 'Wie bezahlen wir? Was gilt bei Stornierung?',
  faq4p: 'Buchen Sie direkt auf dieser Seite und zahlen Sie sicher per Karte über Stripe. Kostenlose Stornierung bis 2 Tage vor Abfahrt; innerhalb von 2 Tagen gelten die Bedingungen der Bestätigung.',
  contact_h: 'Reise anfragen',
  contact_p: 'Erzählen Sie uns von Ihren Plänen. Wir antworten binnen 24 Stunden mit Route und Preis.',
  contact_info_h: 'Kontakt',
  info_addr_h: 'Adresse',
  info_addr_p: 'Wird bestätigt.',
  info_mail_h: 'E-Mail',
  info_mail_p: 'Wird bestätigt.',
  info_tel_h: 'Telefon',
  info_tel_p: 'Wird bestätigt.',
  map_ph: 'Die Karte wird ergänzt, sobald die Adresse bestätigt ist.',
  contact_note_h: 'Direkt auf dieser Seite buchen',
  contact_note_p: 'Buchen Sie direkt hier und zahlen Sie sicher per Karte über Stripe. Für individuelle oder mehrtägige Touren schreiben Sie uns einfach über das Formular unten.',
  f_name: 'Name',
  f_contact: 'Kontakt (WhatsApp / LINE / WeChat)',
  f_date: 'Datum',
  f_pax: 'Personen',
  f_route: 'Kategorie',
  f_vehicle: 'Fahrzeug',
  f_msg: 'Nachricht',
  v_sedan: 'Limousine — bis zu 3 Gäste',
  v_alphard: 'Alphard — bis zu 6 Gäste',
  v_hiace: 'Hiace — bis zu 9 Gäste',
  f_submit: 'Anfrage senden',
  confirmTitle: 'Vielen Dank!',
  confirmEnq: 'Wir haben Ihre Anfrage erhalten und melden uns innerhalb von 24 Stunden.',
  foot1: 'Privater Chauffeurservice & individuelle Touren in Kansai.<br>Osaka, Japan',
  foot2h: 'Unternehmen',
  foot2: 'Firmenname, Adresse und Registrierungsnummer werden nach Bestätigung ergänzt.',
  foot3h: 'Kontakt',
  foot3: 'Anfragen über das Formular auf der Kontaktseite.<br>Wir antworten innerhalb von 24 Stunden.',
  copy: '© 2026 OK Travel International. Alle Rechte vorbehalten.',
  hero_kicker: 'JAPAN · PRIVATER CHARTER',
  kicker_routes: 'ROUTEN',
  kicker_services: 'LEISTUNGEN',
  kicker_region: 'REGION',
  kicker_regions: 'REGIONEN',
  kicker_how: 'SO FUNKTIONIERT\'S',
  kicker_rev: 'BEWERTUNGEN',
  kicker_faq: 'FAQ',
  kicker_about: 'ÜBER UNS',
  kicker_team: 'TEAM',
  kicker_vehicles: 'FAHRZEUGE',
  kicker_company: 'UNTERNEHMEN',
  kicker_contact: 'KONTAKT',
  title_home: 'Startseite — OK Travel International',
  title_routes: 'Routen — OK Travel International',
  title_about: 'Über uns — OK Travel International',
  title_contact: 'Anfragen — OK Travel International',
  pd_back: '← Zurück zu den Routen',
  pd_ph_main: 'Hauptfoto — Platzhalter',
  pd_ph_thumb: 'Foto — Platzhalter',
  pd_intro_h: 'Überblick',
  pd_intro_tbd: 'Die Beschreibung folgt, sobald die Produktdetails vorliegen.',
  pd_itin_h: 'Ablauf',
  pd_itin_tbd: 'Der Ablauf folgt, sobald die Produktdetails vorliegen.',
  pd_stop_tbd: 'Details folgen',
  pd_duration: 'Dauer',
  pd_group: 'Gruppengröße',
  pd_book_h: 'Diese Reise buchen',
  pd_per_vehicle: 'Pro Fahrzeug, nicht pro Person',
  pd_kansai_charter: 'Kansai-Tagescharter',
  pd_kansai_airport: 'Kansai-Flughafentransfer',
  pd_kansai_multi: 'Kansai-Mehrtagestour',
  pd_tokyo_charter: 'Tokio-Tagescharter',
  pd_tokyo_airport: 'Tokio-Flughafentransfer',
  pd_tokyo_multi: 'Tokio-Mehrtagestour',
  title_product: 'Produkt — OK Travel International',
  pd_intro_37449: 'Tagescharter in der Kansai-Region mit eigenem Fahrzeug und Fahrer. Preis je nach Fahrzeugtyp, inklusive eines vollen Chartertages.',
  pd_tiers_h: 'Preis je Fahrzeug',
  pd_seat5: '5-Sitzer',
  pd_seat7: '7-Sitzer',
  pd_seat9: '9-Sitzer',
  nav_airport: 'Flughafentransfer',
  title_airport: 'Flughafentransfer — OK Travel International',
  ap_h: 'Flughafentransfer von Tür zu Tür.',
  ap_p: 'Wählen Sie Flughafen und Ziel. Wir zeigen Route und Preis — dann buchen Sie.',
  ap_from_h: 'Ab',
  ap_to_h: 'Bis',
  ap_from_ph: 'Flughafen suchen…',
  ap_to_ph: 'Hotel, Bahnhof oder Adresse suchen…',
  ap_flight: 'Flugnummer',
  ap_flight_ph: 'z. B. NH123 (optional)',
  ap_popular: 'Beliebte Ziele',
  ap_searching: 'Suche…',
  ap_noresult: 'Keine Ergebnisse — versuchen Sie einen anderen Namen',
  ap_need_both: 'Bitte zuerst Flughafen und Ziel wählen',
  ap_summary_h: 'Ihr Transfer',
  ap_note: 'Preis pro Fahrzeug, nicht pro Person. Empfang bei Ankunft inklusive.',
  ap_book: 'Diesen Transfer buchen',
  ap_route_h: 'Route',
  ap_dist: 'Entfernung',
  ap_dur: 'Fahrzeit',
  ap_time: 'Uhrzeit',
};
I18N.es = {
  nav_routes: 'Rutas',
  nav_about: 'Nosotros',
  nav_contact: 'Consultar',
  hero_h: 'Japón, a tu ritmo.',
  hero_p: 'Coche privado con conductor local por todo Japón, de Hokkaido a Okinawa. Sin prisas ni multitudes: tu día, tu ruta.',
  hero_cta1: 'Ver rutas',
  hero_cta2: 'Planificar mi viaje',
  hero2_kicker: 'OKINAWA · ESCAPADA DE TEMPORADA',
  hero2_h: 'La primera temporada de sakura en Japón.',
  hero2_p: 'Antes de que la primavera llegue al continente, las colinas de Okinawa se tiñen de rosa intenso. Persigue las primeras flores en coche privado con nuestro conductor local.',
  hero3_kicker: 'TRASLADOS AL AEROPUERTO · PUERTA A PUERTA',
  hero3_h: 'Del aeropuerto a tu hotel, sin esfuerzo.',
  hero3_p: 'Sin trenes ni transbordos. Al salir de llegadas, súbete directo a un coche privado con nuestro conductor local.',
  hero_note: 'Reserva directamente en esta web y paga con tarjeta de forma segura vía Stripe.',
  home_intro_h: 'Un coche privado, un conductor local y un día que se adapta a ti.',
  home_intro_p: 'Somos un pequeño equipo de Kansai con vehículos y conductores propios. Sin viajes compartidos ni horarios de grupo fijos: dinos adónde quieres ir y construimos el día a tu medida.',
  svc_h: 'Qué hacemos',
  cat_charter: 'Excursiones de un día',
  cat_charter_d: 'Coche privado con conductor todo el día: ve adonde quieras, a tu ritmo.',
  cat_airport: 'Traslados al aeropuerto',
  cat_airport_d: 'Recogida y traslado puerta a puerta. Sin trenes ni cargar maletas.',
  cat_point: 'Traslados punto a punto',
  cat_point_d: 'Traslados directos entre ciudades, hoteles y lugares de interés.',
  cat_multi: 'Viajes de varios días',
  cat_multi_d: 'Rutas de varios días con estancias en el camino, diseñadas a tu medida.',
  cat_companion: 'Servicio de acompañante',
  cat_companion_d: 'Un acompañante local camina contigo: te guía, traduce y hace fotos.',
  cat_special: 'Ofertas especiales',
  cat_special_d: 'Ofertas por tiempo limitado: cuando se acaban, se acaban.',
  reg_h: 'Explora Japón por regiones',
  map_okinawa: 'Okinawa',
  reg_p: 'Las rutas están organizadas por región. Elige una región para ver sus rutas; los detalles y precios están en preparación.',
  reg_mvp_p: 'Por ahora, dos regiones: Kansai y Tokyo. Elige una para ver sus rutas. Pronto habrá más regiones.',
  reg_tokyo: 'Tokyo',
  reg_tokyo_d: 'Tokyo, Yokohama, Nikko, Hakone.',
  reg_hokkaido: 'Hokkaido',
  reg_hokkaido_d: 'Sapporo, Otaru, Furano, Hakodate.',
  reg_tohoku: 'Tohoku',
  reg_tohoku_d: 'Sendai, Aomori, Yamagata, Akita.',
  reg_kanto: 'Kanto',
  reg_kanto_d: 'Tokyo, Yokohama, Nikko, Hakone.',
  reg_chubu: 'Chubu',
  reg_chubu_d: 'Nagoya, Takayama, Kanazawa, monte Fuji.',
  reg_kansai: 'Kansai',
  reg_kansai_d: 'Osaka, Kyoto, Nara, Kobe.',
  reg_chugoku: 'Chugoku',
  reg_chugoku_d: 'Hiroshima, Okayama, Tottori, Matsue.',
  reg_shikoku: 'Shikoku',
  reg_shikoku_d: 'Takamatsu, Matsuyama, Tokushima, Kochi.',
  reg_kyushu: 'Kyushu y Okinawa',
  reg_kyushu_d: 'Fukuoka, Nagasaki, Kumamoto, Okinawa.',
  spots_h: 'Lugares destacados',
  trust_list_h: 'Qué ofrecemos',
  t1b: 'Operador con licencia',
  t1s: 'Vehículos con matrícula verde',
  t2b: 'Fotos reales',
  t2s: 'Coches y conductores propios',
  t3b: 'Registro turístico',
  t3s: 'N.º de registro pendiente',
  t4b: 'Atención en inglés',
  t4s: 'Respuesta en 24 horas',
  t5b: 'Solo grupo privado',
  t5s: 'Solo tu grupo, sin traslados compartidos',
  ph1s: 'Toyota Alphard: nuestro vehículo principal (foto por reemplazar con fotos reales).',
  ph2s: 'Tu conductor: profesional, local y angloparlante (foto por reemplazar con fotos reales).',
  routes_h: 'Rutas',
  routes_p: 'Coche privado con conductor incluido. Los precios son por vehículo, no por persona. Elige una región abajo y reserva directamente aquí con tarjeta.',
  filter_all: 'Todo',
  card_tbd: 'Ruta por definir',
  card_duration: 'Duración: por definir',
  price_tbd: 'Precio por confirmar',
  price_from: 'Desde',
  routes_note: 'Estamos preparando las rutas; detalles y precios por confirmar.',
  bookBtn: 'Reservar →',
  view_routes: 'Ver rutas →',
  view_all_regions: 'Ver las 8 regiones →',
  about_h: 'Sobre OK Travel',
  about_p: 'Un pequeño equipo de transporte privado en Kansai. Nuestros coches, nuestros conductores, nuestro nombre en tu reserva.',
  about_intro_h: 'Quiénes somos',
  about_intro_p: 'Presentación de la empresa pendiente por parte del propietario.',
  team_h: 'Nuestro equipo',
  team_p: 'Información del equipo pendiente por parte del propietario.',
  team_ph: 'Miembro del equipo — por definir',
  team_ph_s: 'Nombre y puesto pendientes.',
  vehicles_h: 'Vehículos y conductores',
  vehicles_p: 'Detalles de los vehículos y fotos reales pendientes por parte del propietario.',
  company_h: 'Información de la empresa',
  company_p: 'Razón social, dirección y número de registro turístico pendientes por parte del propietario.',
  how_h: 'Cómo funciona',
  s1h: 'Consulta',
  s1p: 'Dinos la fecha, cuántas personas son y adónde quieren ir.',
  s2h: 'Planificamos',
  s2p: 'En 24 horas te enviamos ruta y precio. La ajustamos hasta que encaje contigo.',
  s3h: 'Confirma',
  s3p: 'Confirma la ruta y el vehículo. Tu coche y conductor quedan reservados.',
  s4h: 'Viaja',
  s4p: 'Tu conductor te recoge en el hotel. El día sigue tu horario.',
  rev_h: 'Lo que dicen nuestros huéspedes',
  rev_p: 'Estamos recopilando reseñas reales de huéspedes. Aquí solo aparecerán reseñas auténticas, nada inventado.',
  faq_h: 'Preguntas frecuentes',
  faq1h: '¿El precio es por persona o por vehículo?',
  faq1p: 'Por vehículo. Un precio cubre a todo tu grupo hasta el número de plazas. Hay vehículos de 5, 7 y 10 plazas: cuanto más grande el grupo, más compensa un coche grande.',
  faq2h: '¿Podemos cambiar el plan el mismo día?',
  faq2p: 'Sí. Cámbialo antes del viaje o díselo al conductor ese día, siempre que el tiempo lo permita. Cambiar a otra ciudad puede tener un coste extra, y te lo diremos antes.',
  faq3h: '¿Cómo funciona el tiempo extra?',
  faq3p: 'El servicio estándar es de 10 horas. La hora extra cuesta ¥5.000 (menos de 10 plazas). De noche, de 22:00 a 6:00, se añaden ¥2.000.',
  faq4h: '¿Cómo pagamos? ¿Cuál es la política de cancelación?',
  faq4p: 'Reserva directamente en esta web y paga con tarjeta de forma segura vía Stripe. Cancelación gratuita hasta 2 días antes de la salida; dentro de esos 2 días se aplican las condiciones de la confirmación.',
  contact_h: 'Consulta sobre tu viaje',
  contact_p: 'Cuéntanos tu plan. Respondemos en 24 horas con ruta y precio.',
  contact_info_h: 'Contacto',
  info_addr_h: 'Dirección',
  info_addr_p: 'Por confirmar.',
  info_mail_h: 'Correo',
  info_mail_p: 'Por confirmar.',
  info_tel_h: 'Teléfono',
  info_tel_p: 'Por confirmar.',
  map_ph: 'El mapa se añadirá cuando se confirme la dirección.',
  contact_note_h: 'Reserva directamente aquí',
  contact_note_p: 'Reserva en esta web y paga de forma segura con tarjeta vía Stripe. Para rutas a medida o de varios días, cuéntanos tu plan en el formulario de abajo.',
  f_name: 'Nombre',
  f_contact: 'Contacto (WhatsApp / LINE / WeChat)',
  f_date: 'Fecha',
  f_pax: 'Pasajeros',
  f_route: 'Categoría',
  f_vehicle: 'Vehículo',
  f_msg: 'Mensaje',
  v_sedan: 'Sedán — hasta 3 pasajeros',
  v_alphard: 'Alphard — hasta 6 pasajeros',
  v_hiace: 'Hiace — hasta 9 pasajeros',
  f_submit: 'Enviar consulta',
  confirmTitle: '¡Gracias!',
  confirmEnq: 'Recibimos tu consulta y te responderemos en menos de 24 horas.',
  foot1: 'Coche privado con conductor y tours a medida en Kansai.<br>Osaka, Japón',
  foot2h: 'Empresa',
  foot2: 'Nombre de la empresa, dirección y número de registro turístico pendientes de confirmación.',
  foot3h: 'Contacto',
  foot3: 'Consultas a través del formulario de la página de contacto.<br>Respondemos en 24 horas.',
  copy: '© 2026 OK Travel International. Todos los derechos reservados.',
  hero_kicker: 'JAPÓN · CHÁRTER PRIVADO',
  kicker_routes: 'RUTAS',
  kicker_services: 'SERVICIOS',
  kicker_region: 'REGIÓN',
  kicker_regions: 'REGIONES',
  kicker_how: 'CÓMO FUNCIONA',
  kicker_rev: 'RESEÑAS',
  kicker_faq: 'PREGUNTAS FRECUENTES',
  kicker_about: 'NOSOTROS',
  kicker_team: 'EQUIPO',
  kicker_vehicles: 'VEHÍCULOS',
  kicker_company: 'EMPRESA',
  kicker_contact: 'CONTACTO',
  title_home: 'Inicio — OK Travel International',
  title_routes: 'Rutas — OK Travel International',
  title_about: 'Nosotros — OK Travel International',
  title_contact: 'Consultar — OK Travel International',
  pd_back: '← Volver a las rutas',
  pd_ph_main: 'Foto principal — marcador',
  pd_ph_thumb: 'Foto — marcador',
  pd_intro_h: 'Introducción',
  pd_intro_tbd: 'La introducción se añadirá cuando lleguen los detalles del producto.',
  pd_itin_h: 'Itinerario',
  pd_itin_tbd: 'El itinerario se añadirá cuando lleguen los detalles del producto.',
  pd_stop_tbd: 'Detalles pendientes',
  pd_duration: 'Duración',
  pd_group: 'Grupo',
  pd_book_h: 'Reservar este viaje',
  pd_per_vehicle: 'Por vehículo, no por persona',
  pd_kansai_charter: 'Chárter de un día en Kansai',
  pd_kansai_airport: 'Traslado al aeropuerto de Kansai',
  pd_kansai_multi: 'Tour de varios días en Kansai',
  pd_tokyo_charter: 'Chárter de un día en Tokio',
  pd_tokyo_airport: 'Traslado al aeropuerto de Tokio',
  pd_tokyo_multi: 'Tour de varios días en Tokio',
  title_product: 'Producto — OK Travel International',
  pd_intro_37449: 'Chárter privado de un día en Kansai, con coche y conductor propios. Precio según el tipo de vehículo, día completo incluido.',
  pd_tiers_h: 'Precio por vehículo',
  pd_seat5: '5 plazas',
  pd_seat7: '7 plazas',
  pd_seat9: '9 plazas',
  nav_airport: 'Traslados al aeropuerto',
  title_airport: 'Traslados al aeropuerto — OK Travel International',
  ap_h: 'Traslados al aeropuerto, puerta a puerta.',
  ap_p: 'Elija el aeropuerto y el destino. Le mostramos la ruta y el precio, y luego reserva.',
  ap_from_h: 'Desde',
  ap_to_h: 'Hasta',
  ap_from_ph: 'Buscar un aeropuerto…',
  ap_to_ph: 'Buscar un hotel, una estación o una dirección…',
  ap_flight: 'Número de vuelo',
  ap_flight_ph: 'p. ej. NH123 (opcional)',
  ap_popular: 'Destinos populares',
  ap_searching: 'Buscando…',
  ap_noresult: 'Sin resultados: pruebe con otro nombre',
  ap_need_both: 'Elija primero un aeropuerto y un destino',
  ap_summary_h: 'Su traslado',
  ap_note: 'Precio por vehículo, no por persona. Recepción a la llegada incluida.',
  ap_book: 'Reservar este traslado',
  ap_route_h: 'Ruta',
  ap_dist: 'Distancia',
  ap_dur: 'Tiempo de viaje',
  ap_time: 'Hora',
};
I18N.it = {
  nav_routes: 'Itinerari',
  nav_about: 'Chi siamo',
  nav_contact: 'Richiedi',
  hero_h: 'Il Giappone, al tuo ritmo.',
  hero_p: 'Noleggio auto privata con autista locale in tutto il Giappone, da Hokkaido a Okinawa. Niente fretta, niente folle: la tua giornata, il tuo itinerario.',
  hero_cta1: 'Vedi gli itinerari',
  hero_cta2: 'Pianifica il mio viaggio',
  hero2_kicker: 'OKINAWA · FUGA STAGIONALE',
  hero2_h: 'La prima stagione dei ciliegi in Giappone.',
  hero2_p: 'Prima che la primavera arrivi sulla terraferma, le colline di Okinawa si tingono di rosa intenso. Insegui le prime fioriture in auto privata con il nostro autista locale.',
  hero3_kicker: 'TRANSFER AEROPORTUALI · PORTA A PORTA',
  hero3_h: 'Dall\'arrivo all\'hotel, senza pensieri.',
  hero3_p: 'Niente treni, niente cambi. Appena usciti dagli arrivi, sali direttamente in auto privata con il nostro autista locale.',
  hero_note: 'Prenota direttamente sul sito e paga con carta in sicurezza tramite Stripe.',
  home_intro_h: 'Un\'auto privata, un autista locale, e una giornata che si adatta a te.',
  home_intro_p: 'Siamo un piccolo team del Kansai con veicoli e autisti nostri. Niente corse condivise, niente orari di gruppo fissi: dicci dove vuoi andare e costruiamo la giornata intorno a te.',
  svc_h: 'Cosa facciamo',
  cat_charter: 'Gite giornaliere con autista',
  cat_charter_d: 'Auto e autista privati per tutto il giorno: vai dove vuoi, con i tuoi tempi.',
  cat_airport: 'Transfer aeroportuali',
  cat_airport_d: 'Da porta a porta, da e per l\'aeroporto. Niente treni, niente valigie da trascinare.',
  cat_point: 'Transfer diretti',
  cat_point_d: 'Trasferimenti a tratta fissa tra città, hotel e luoghi di interesse.',
  cat_multi: 'Tour di più giorni',
  cat_multi_d: 'Viaggi di più giorni con soste lungo il percorso, costruiti su misura per te.',
  cat_companion: 'Accompagnatore locale',
  cat_companion_d: 'Una persona del posto al tuo fianco: ti guida, traduce e scatta foto.',
  cat_special: 'Offerte speciali',
  cat_special_d: 'Offerte a tempo limitato: finite queste, non tornano.',
  reg_h: 'Esplora il Giappone per regione',
  map_okinawa: 'Okinawa',
  reg_p: 'Gli itinerari sono organizzati per regione. Scegli una regione per vedere i suoi itinerari: dettagli e prezzi in preparazione.',
  reg_mvp_p: 'Per ora due regioni — Kansai e Tokyo. Scegline una per vedere gli itinerari. Altre regioni in arrivo.',
  reg_tokyo: 'Tokyo',
  reg_tokyo_d: 'Tokyo, Yokohama, Nikko, Hakone.',
  reg_hokkaido: 'Hokkaido',
  reg_hokkaido_d: 'Sapporo, Otaru, Furano, Hakodate.',
  reg_tohoku: 'Tohoku',
  reg_tohoku_d: 'Sendai, Aomori, Yamagata, Akita.',
  reg_kanto: 'Kanto',
  reg_kanto_d: 'Tokyo, Yokohama, Nikko, Hakone.',
  reg_chubu: 'Chubu',
  reg_chubu_d: 'Nagoya, Takayama, Kanazawa, monte Fuji.',
  reg_kansai: 'Kansai',
  reg_kansai_d: 'Osaka, Kyoto, Nara, Kobe.',
  reg_chugoku: 'Chugoku',
  reg_chugoku_d: 'Hiroshima, Okayama, Tottori, Matsue.',
  reg_shikoku: 'Shikoku',
  reg_shikoku_d: 'Takamatsu, Matsuyama, Tokushima, Kochi.',
  reg_kyushu: 'Kyushu e Okinawa',
  reg_kyushu_d: 'Fukuoka, Nagasaki, Kumamoto, Okinawa.',
  spots_h: 'Tappe celebri',
  trust_list_h: 'Cosa offriamo',
  t1b: 'Operatore autorizzato',
  t1s: 'Veicoli con targa verde',
  t2b: 'Foto reali',
  t2s: 'Auto e autisti nostri',
  t3b: 'Licenza turistica',
  t3s: 'Numero di licenza in arrivo',
  t4b: 'Supporto in inglese',
  t4s: 'Risposta entro 24 ore',
  t5b: 'Solo privato',
  t5s: 'Solo il tuo gruppo, niente viaggi condivisi',
  ph1s: 'Toyota Alphard — il nostro veicolo principale (foto da sostituire con foto reali).',
  ph2s: 'Il tuo autista — professionale, del posto, anglofono (foto da sostituire con foto reali).',
  routes_h: 'Itinerari',
  routes_p: 'Auto privata con autista incluso. I prezzi sono a veicolo, non a persona. Scegli una regione qui sotto e prenota direttamente sul sito con carta.',
  filter_all: 'Tutto',
  card_tbd: 'Itinerario da definire',
  card_duration: 'Durata: da definire',
  price_tbd: 'Prezzo da confermare',
  price_from: 'Da',
  routes_note: 'Gli itinerari sono in preparazione: dettagli e prezzi da confermare.',
  bookBtn: 'Prenota →',
  view_routes: 'Vedi gli itinerari →',
  view_all_regions: 'Vedi tutte le 8 regioni →',
  about_h: 'Chi è OK Travel',
  about_p: 'Un piccolo team di noleggio con conducente nel Kansai. Le nostre auto, i nostri autisti, il nostro nome sulla prenotazione.',
  about_intro_h: 'Chi siamo',
  about_intro_p: 'Presentazione aziendale a cura del titolare.',
  team_h: 'Il nostro team',
  team_p: 'Informazioni sul team a cura del titolare.',
  team_ph: 'Membro del team — da definire',
  team_ph_s: 'Nome e ruolo in arrivo.',
  vehicles_h: 'I nostri veicoli e autisti',
  vehicles_p: 'Dettagli dei veicoli e foto reali a cura del titolare.',
  company_h: 'Dati aziendali',
  company_p: 'Ragione sociale, indirizzo e numero di licenza a cura del titolare.',
  how_h: 'Come funziona',
  s1h: 'Richiedi',
  s1p: 'Dicci la data, quante persone siete e dove volete andare.',
  s2h: 'Pianifichiamo',
  s2p: 'Entro 24 ore ricevi itinerario e prezzo. Lo modifichiamo finché non è perfetto.',
  s3h: 'Conferma',
  s3p: 'Conferma itinerario e veicolo: auto e autista sono riservati per te.',
  s4h: 'Parti',
  s4p: 'Il tuo autista ti incontra in hotel. La giornata segue i tuoi ritmi.',
  rev_h: 'Cosa dicono i nostri ospiti',
  rev_p: 'Stiamo raccogliendo recensioni reali. Qui troverai solo recensioni autentiche, niente di inventato.',
  faq_h: 'Domande frequenti',
  faq1h: 'Il prezzo è a persona o a veicolo?',
  faq1p: 'A veicolo. Un solo prezzo per tutto il gruppo, fino al numero di posti. Le auto sono da 5, 7 e 10 posti: più grande è il gruppo, più conviene un\'auto grande.',
  faq2h: 'Possiamo cambiare programma il giorno stesso?',
  faq2p: 'Sì. Cambialo prima del viaggio, o dillo all\'autista il giorno stesso, se il tempo lo permette. Passare a un\'altra città può costare di più, e te lo diremo prima.',
  faq3h: 'Come funziona lo straordinario?',
  faq3p: 'Il servizio standard è di 10 ore. Lo straordinario costa ¥5.000 l\'ora (sotto i 10 posti). Di notte, dalle 22:00 alle 6:00, si aggiungono ¥2.000.',
  faq4h: 'Come si paga? Qual è la politica di cancellazione?',
  faq4p: 'Prenota direttamente sul sito e paga con carta in sicurezza tramite Stripe. Cancellazione gratuita fino a 2 giorni prima della partenza; entro 2 giorni si applicano le condizioni di conferma.',
  contact_h: 'Chiedi informazioni sul viaggio',
  contact_p: 'Raccontaci il tuo programma. Rispondiamo entro 24 ore con itinerario e preventivo.',
  contact_info_h: 'Contatti',
  info_addr_h: 'Indirizzo',
  info_addr_p: 'Da confermare.',
  info_mail_h: 'Email',
  info_mail_p: 'Da confermare.',
  info_tel_h: 'Telefono',
  info_tel_p: 'Da confermare.',
  map_ph: 'La mappa sarà aggiunta una volta confermato l\'indirizzo.',
  contact_note_h: 'Prenota direttamente sul sito',
  contact_note_p: 'Prenota qui e paga con carta in sicurezza tramite Stripe. Per viaggi su misura o di più giorni, raccontaci il tuo programma nel modulo qui sotto.',
  f_name: 'Nome',
  f_contact: 'Contatto (WhatsApp / LINE / WeChat)',
  f_date: 'Fecha',
  f_pax: 'Passeggeri',
  f_route: 'Categoria',
  f_vehicle: 'Veicolo',
  f_msg: 'Messaggio',
  v_sedan: 'Berlina — fino a 3 ospiti',
  v_alphard: 'Alphard — fino a 6 ospiti',
  v_hiace: 'Hiace — fino a 9 ospiti',
  f_submit: 'Invia richiesta',
  confirmTitle: 'Grazie!',
  confirmEnq: 'Abbiamo ricevuto la tua richiesta e ti risponderemo entro 24 ore.',
  foot1: 'Noleggio auto privata con autista e tour su misura nel Kansai.<br>Osaka, Giappone',
  foot2h: 'Azienda',
  foot2: 'Ragione sociale, indirizzo e numero di licenza da aggiungere una volta confermati.',
  foot3h: 'Contatti',
  foot3: 'Per informazioni, usa il modulo nella pagina Contatti.<br>Rispondiamo entro 24 ore.',
  copy: '© 2026 OK Travel International. Tutti i diritti riservati.',
  hero_kicker: 'GIAPPONE · NOLEGGIO PRIVATO',
  kicker_routes: 'ITINERARI',
  kicker_services: 'SERVIZI',
  kicker_region: 'REGIONE',
  kicker_regions: 'REGIONI',
  kicker_how: 'COME FUNZIONA',
  kicker_rev: 'RECENSIONI',
  kicker_faq: 'FAQ',
  kicker_about: 'CHI SIAMO',
  kicker_team: 'TEAM',
  kicker_vehicles: 'VEICOLI',
  kicker_company: 'AZIENDA',
  kicker_contact: 'CONTATTI',
  title_home: 'Home — OK Travel International',
  title_routes: 'Itinerari — OK Travel International',
  title_about: 'Chi siamo — OK Travel International',
  title_contact: 'Contattaci — OK Travel International',
  pd_back: '← Torna agli itinerari',
  pd_ph_main: 'Foto principale — segnaposto',
  pd_ph_thumb: 'Foto — segnaposto',
  pd_intro_h: 'Introduzione',
  pd_intro_tbd: 'La descrizione verrà aggiunta quando arriveranno i dettagli del prodotto.',
  pd_itin_h: 'Itinerario',
  pd_itin_tbd: 'L’itinerario verrà aggiunto quando arriveranno i dettagli del prodotto.',
  pd_stop_tbd: 'Dettagli in arrivo',
  pd_duration: 'Durata',
  pd_group: 'Gruppo',
  pd_book_h: 'Prenota questo viaggio',
  pd_per_vehicle: 'A veicolo, non a persona',
  pd_kansai_charter: 'Charter di un giorno nel Kansai',
  pd_kansai_airport: 'Trasferimento aeroporto del Kansai',
  pd_kansai_multi: 'Tour di più giorni nel Kansai',
  pd_tokyo_charter: 'Charter di un giorno a Tokyo',
  pd_tokyo_airport: 'Trasferimento aeroporto di Tokyo',
  pd_tokyo_multi: 'Tour di più giorni a Tokyo',
  title_product: 'Prodotto — OK Travel International',
  pd_intro_37449: 'Charter privato di un giorno nel Kansai, con auto e autista dedicati. Prezzo per tipo di veicolo, giornata intera inclusa.',
  pd_tiers_h: 'Prezzo per veicolo',
  pd_seat5: '5 posti',
  pd_seat7: '7 posti',
  pd_seat9: '9 posti',
  nav_airport: 'Transfer aeroportuali',
  title_airport: 'Transfer aeroportuali — OK Travel International',
  ap_h: 'Transfer aeroportuali, porta a porta.',
  ap_p: 'Scegli l’aeroporto e la destinazione. Ti mostriamo percorso e prezzo, poi prenoti.',
  ap_from_h: 'Da',
  ap_to_h: 'A',
  ap_from_ph: 'Cerca un aeroporto…',
  ap_to_ph: 'Cerca un hotel, una stazione o un indirizzo…',
  ap_flight: 'Numero del volo',
  ap_flight_ph: 'es. NH123 (facoltativo)',
  ap_popular: 'Destinazioni popolari',
  ap_searching: 'Ricerca…',
  ap_noresult: 'Nessun risultato: prova un altro nome',
  ap_need_both: 'Scegli prima un aeroporto e una destinazione',
  ap_summary_h: 'Il tuo transfer',
  ap_note: 'Prezzo per veicolo, non per persona. Accoglienza all’arrivo inclusa.',
  ap_book: 'Prenota questo transfer',
  ap_route_h: 'Percorso',
  ap_dist: 'Distanza',
  ap_dur: 'Tempo di percorrenza',
  ap_time: 'Ora',
};

/* 9 languages, all translated (156 keys each).
   Stored 'zh' (the old toggle's value) maps to 'zh-CN'. */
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
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-ph'));
  });
  document.querySelectorAll('[data-alt-en]').forEach(el => {
    el.alt = lang === 'zh-CN' ? (el.getAttribute('data-alt-zh') || el.getAttribute('data-alt-en')) : el.getAttribute('data-alt-en');
  });
  const tk = document.body && document.body.getAttribute('data-title');
  if (tk) document.title = t(tk);
  const ll = document.getElementById('sideLangLabel');
  if (ll) ll.textContent = LANG_SHORT[lang] || lang.toUpperCase();
  const lm = document.getElementById('sideLangMenu');
  if (lm) lm.querySelectorAll('li').forEach(li => li.setAttribute('aria-selected', li.dataset.value === lang ? 'true' : 'false'));
  if (typeof renderRegionMap === 'function') renderRegionMap();
  if (typeof renderRouteSelect === 'function') renderRouteSelect();
  if (typeof window.equalizeHeroSlides === 'function') window.equalizeHeroSlides();
  initProduct();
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
  /* tier rows: plain price, no "From" prefix. */
  document.querySelectorAll('[data-price-usd-plain]').forEach(el => {
    const usd = parseFloat(el.getAttribute('data-price-usd-plain'));
    if (isNaN(usd)) return;
    el.textContent = fmtPrice(usd);
  });
}
function applyCurrency() {
  renderPrices();
  const cs = document.getElementById('sideCurSym');
  if (cs) cs.textContent = CUR_SYMBOLS[currency] || '$';
  const cl = document.getElementById('sideCurLabel');
  if (cl) cl.textContent = currency;
  const cm = document.getElementById('sideCurMenu');
  if (cm) cm.querySelectorAll('li').forEach(li => li.setAttribute('aria-selected', li.dataset.value === currency ? 'true' : 'false'));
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


/* side rail (language + currency). The rail is fixed to the right edge
   and follows the page as it scrolls. Menus are built from LANGS /
   CURRENCIES; picking one calls setLang / setCurrency, which re-sync
   the rail buttons and the checkmarks via applyLang / applyCurrency.
   A flyout closes on outside click or Escape. */
const LANG_SHORT = { en: 'EN', 'zh-CN': '简', 'zh-TW': '繁', ja: '日', ko: '한', fr: 'FR', de: 'DE', es: 'ES', it: 'IT' };
function buildMenu(menuId, items, onPick) {
  const menu = document.getElementById(menuId);
  if (!menu) return;
  menu.innerHTML = items.map(it =>
    '<li role="option" data-value="' + it.value + '" aria-selected="false">' +
    '<span>' + it.label + '</span><span class="tick">\u2713</span></li>').join('');
  menu.addEventListener('click', function (e) {
    const li = e.target.closest('li');
    if (!li) return;
    onPick(li.getAttribute('data-value'));
    closeSideMenus();
  });
}
function closeSideMenus() {
  document.querySelectorAll('.side-item.open').forEach(function (d) {
    d.classList.remove('open');
    const b = d.querySelector('.side-btn');
    if (b) b.setAttribute('aria-expanded', 'false');
  });
}
function initSideRail() {
  buildMenu('sideLangMenu', LANGS.map(l => ({ value: l.code, label: l.label })), setLang);
  buildMenu('sideCurMenu', CURRENCIES.map(c => ({ value: c, label: c + ' ' + (CUR_SYMBOLS[c] || '') })), setCurrency);
  document.querySelectorAll('.side-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const item = btn.closest('.side-item');
      const wasOpen = item.classList.contains('open');
      closeSideMenus();
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.side-item')) closeSideMenus();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSideMenus();
  });
  /* header shadow once the page scrolls (the header is sticky). */
  const header = document.querySelector('header.site');
  if (header) {
    const onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
}


/* product detail page: one template, filled from ?id=. Prices are the
   WP demo products (lowest tier); Tokyo prices are TBD until the real
   products arrive Dec 24. */
const PRODUCTS = {
  'kansai-charter': { nameKey: 'pd_kansai_charter', priceUSD: 400, cat: 'charter',
    introKey: 'pd_intro_37449',
    tiers: [{ seatKey: 'pd_seat5', price: 400 }, { seatKey: 'pd_seat7', price: 480 }, { seatKey: 'pd_seat9', price: 520 }] },
  'kansai-airport': { nameKey: 'pd_kansai_airport', priceUSD: 70, cat: 'airport' },
  'kansai-multi': { nameKey: 'pd_kansai_multi', priceUSD: null, cat: 'multi' },
  'tokyo-charter': { nameKey: 'pd_tokyo_charter', priceUSD: null, cat: 'charter' },
  'tokyo-airport': { nameKey: 'pd_tokyo_airport', priceUSD: null, cat: 'airport' },
  'tokyo-multi': { nameKey: 'pd_tokyo_multi', priceUSD: null, cat: 'multi' }
};
function initProduct() {
  const nameEl = document.getElementById('pdName');
  if (!nameEl) return; /* not a product page */
  const q = new URLSearchParams(location.search).get('id');
  const p = PRODUCTS[q] || PRODUCTS['kansai-charter'];
  nameEl.textContent = t(p.nameKey);
  document.title = t(p.nameKey) + ' — OK Travel International';
  const priceEl = document.getElementById('pdPrice');
  if (priceEl) {
    if (p.priceUSD) {
      priceEl.setAttribute('data-price-usd', String(p.priceUSD));
    } else {
      priceEl.removeAttribute('data-price-usd');
      priceEl.textContent = t('price_tbd');
    }
  }
  const enq = document.getElementById('pdEnquire');
  if (enq) enq.href = 'contact.html?cat=' + p.cat;
  /* real intro text (WP product 37449) replaces the placeholder note. */
  const introBox = document.getElementById('pdIntroBox');
  if (introBox) {
    if (p.introKey) {
      introBox.className = 'pd-intro';
      introBox.textContent = t(p.introKey);
    } else {
      /* other products: restore the placeholder (the baked default is kansai's). */
      introBox.className = 'tbd';
      introBox.textContent = t('pd_intro_tbd');
    }
  }
  /* real vehicle tiers (WP product 37449: 5/7/9 seats). */
  const tiersWrap = document.getElementById('pdTiersWrap');
  const tiersList = document.getElementById('pdTiers');
  if (tiersWrap && tiersList) {
    if (p.tiers) {
      tiersList.innerHTML = p.tiers.map(tr =>
        '<li><span>' + t(tr.seatKey) + '</span><span data-price-usd-plain="' + tr.price + '"></span></li>').join('');
      tiersWrap.hidden = false;
    } else {
      tiersWrap.hidden = true;
    }
  }
}


/* Airport transfers page (airport.html): third-party map via Leaflet +
   OpenStreetMap (no key, no billing). Destination search via Nominatim,
   driving route via OSRM. Prices are the real WP demo prices (KIX only);
   every other airport/zone shows "Price to be confirmed" until real
   prices arrive — no prices are invented. */
const AIRPORTS = [
  { code: 'KIX', name: 'Kansai International (KIX)', lat: 34.4347, lon: 135.2440 },
  { code: 'ITM', name: 'Osaka Itami (ITM)', lat: 34.7855, lon: 135.4382 },
  { code: 'NRT', name: 'Tokyo Narita (NRT)', lat: 35.7719, lon: 140.3929 },
  { code: 'HND', name: 'Tokyo Haneda (HND)', lat: 35.5494, lon: 139.7798 }
];
/* Real demo prices (WP products 37434/37439/37444): [5-seater, 7-seater, 9-seater]. */
const AP_PRICES = {
  KIX: { osaka: [70, 150, 190], kyoto: [140, 220, 260], usj: [120, 200, 240] }
};
const AP_POPULAR = [
  { name: 'Osaka city', zone: 'osaka', lat: 34.6937, lon: 135.5023 },
  { name: 'Kyoto city', zone: 'kyoto', lat: 35.0116, lon: 135.7681 },
  { name: 'Universal Studios Japan (USJ)', zone: 'usj', lat: 34.6654, lon: 135.4323 }
];
function apZoneFromResult(r) {
  const a = r.address || {};
  const hay = [a.city, a.town, a.village, a.county, a.state, r.display_name || ''].join(' ');
  if (/Universal/i.test(hay)) return 'usj';
  if (/Kyoto|京都/i.test(hay)) return 'kyoto';
  if (/Osaka|大阪/i.test(hay)) return 'osaka';
  return null;
}
function apShortName(displayName) {
  return (displayName || '').split(',')[0].trim();
}
function apHaversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371, dLa = (lat2 - lat1) * Math.PI / 180, dLo = (lon2 - lon1) * Math.PI / 180;
  const s = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
  return 2 * R * Math.asin(Math.sqrt(s));
}
function apDotIcon(color) {
  return L.divIcon({ className: 'ap-dot', html: '<span style="display:block;width:16px;height:16px;border-radius:50%;background:' + color + ';border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35)"></span>', iconSize: [16, 16], iconAnchor: [8, 8] });
}
function initAirport() {
  const mapEl = document.getElementById('apMap');
  if (!mapEl || typeof L === 'undefined') return;
  const state = { airport: AIRPORTS[0], dest: null, tier: 0, markers: {}, route: null };
  const map = L.map('apMap').setView([34.65, 135.5], 9);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap contributors' }).addTo(map);
  function setAirport(code) {
    state.airport = AIRPORTS.find(a => a.code === code) || AIRPORTS[0];
    document.querySelectorAll('.ap-airport').forEach(b => b.classList.toggle('on', b.dataset.code === state.airport.code));
    if (state.markers.airport) state.markers.airport.setLatLng([state.airport.lat, state.airport.lon]);
    else state.markers.airport = L.marker([state.airport.lat, state.airport.lon], { icon: apDotIcon('#1d3327') }).addTo(map).bindPopup(state.airport.name);
    map.setView([state.airport.lat, state.airport.lon], 10);
    drawRoute();
    updateSummary();
  }
  function setDest(d) {
    state.dest = d;
    const _m = document.getElementById('apMsg');
    if (_m) _m.classList.remove('show');
    const input = document.getElementById('apTo');
    if (input) input.value = d.name;
    hideResults();
    if (state.markers.dest) state.markers.dest.setLatLng([d.lat, d.lon]);
    else state.markers.dest = L.marker([d.lat, d.lon], { icon: apDotIcon('#2a4a39') }).addTo(map).bindPopup(d.name);
    map.fitBounds(L.latLngBounds([[state.airport.lat, state.airport.lon], [d.lat, d.lon]]).pad(0.25));
    drawRoute();
    updateSummary();
  }
  function drawRoute() {
    if (state.route) { map.removeLayer(state.route); state.route = null; }
    const info = document.getElementById('apRouteInfo');
    if (!state.dest) { if (info) info.textContent = '—'; return; }
    const a = state.airport, d = state.dest;
    fetch('https://router.project-osrm.org/route/v1/driving/' + a.lon + ',' + a.lat + ';' + d.lon + ',' + d.lat + '?overview=full&geometries=geojson')
      .then(r => r.json())
      .then(j => {
        if (!j.routes || !j.routes.length) throw new Error('no route');
        const route = j.routes[0];
        const pts = route.geometry.coordinates.map(c => [c[1], c[0]]);
        state.route = L.polyline(pts, { color: '#1d3327', weight: 4 }).addTo(map);
        if (info) info.textContent = t('ap_dist') + ': ' + (route.distance / 1000).toFixed(1) + ' km · ' + t('ap_dur') + ': ' + Math.round(route.duration / 60) + ' min';
      })
      .catch(() => {
        state.route = L.polyline([[a.lat, a.lon], [d.lat, d.lon]], { color: '#1d3327', weight: 3, dashArray: '6 6' }).addTo(map);
        if (info) info.textContent = t('ap_dist') + ': ' + apHaversineKm(a.lat, a.lon, d.lat, d.lon).toFixed(1) + ' km';
      });
  }
  function apPrices() {
    if (!state.dest) return null;
    const byAirport = AP_PRICES[state.airport.code];
    return byAirport ? (byAirport[state.dest.zone] || null) : null;
  }
  function updateSummary() {
    const prices = apPrices();
    [0, 1, 2].forEach(i => {
      const el = document.getElementById('apTierPrice' + i);
      if (!el) return;
      if (prices) { el.setAttribute('data-price-usd-plain', String(prices[i])); el.textContent = '$' + prices[i]; }
      else { el.removeAttribute('data-price-usd-plain'); el.textContent = t('price_tbd'); }
    });
    if (typeof renderPrices === 'function') renderPrices();
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('apSumFrom', state.airport.name);
    set('apSumTo', state.dest ? state.dest.name : '—');
    set('apSumDate', (document.getElementById('apDate') || {}).value || '—');
    set('apSumTime', (document.getElementById('apTime') || {}).value || '—');
    set('apSumFlight', (document.getElementById('apFlight') || {}).value || '—');
    set('apSumPax', (document.getElementById('apPax') || {}).value || '—');
    set('apSumVehicle', [t('pd_seat5'), t('pd_seat7'), t('pd_seat9')][state.tier]);
    const priceEl = document.getElementById('apSumPrice');
    if (priceEl) {
      if (prices) { priceEl.setAttribute('data-price-usd-plain', String(prices[state.tier])); priceEl.textContent = '$' + prices[state.tier]; }
      else { priceEl.removeAttribute('data-price-usd-plain'); priceEl.textContent = t('price_tbd'); }
    }
    if (typeof renderPrices === 'function') renderPrices();
    const btn = document.getElementById('apBookBtn');
    if (btn) {
      const q = new URLSearchParams({ cat: 'airport', from: state.airport.code, to: state.dest ? state.dest.name : '', date: (document.getElementById('apDate') || {}).value || '', time: (document.getElementById('apTime') || {}).value || '', flight: (document.getElementById('apFlight') || {}).value || '', pax: (document.getElementById('apPax') || {}).value || '', price: prices ? String(prices[state.tier]) : '' });
      btn.href = 'contact.html?' + q.toString();
    }
  }
  const input = document.getElementById('apTo');
  const results = document.getElementById('apResults');
  function hideResults() { if (results) results.classList.remove('open'); }
  let timer = null, seq = 0;
  if (input) {
    input.addEventListener('input', function () {
      const q = input.value.trim();
      clearTimeout(timer);
      if (q.length < 2) { hideResults(); return; }
      timer = setTimeout(function () {
        const my = ++seq;
        if (results) { results.innerHTML = '<li>' + t('ap_searching') + '</li>'; results.classList.add('open'); }
        fetch('https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=jp&limit=5&q=' + encodeURIComponent(q))
          .then(r => r.json())
          .then(list => {
            if (my !== seq || !results) return;
            if (!list.length) { results.innerHTML = '<li>' + t('ap_noresult') + '</li>'; return; }
            results.innerHTML = list.map((r, i) => '<li data-i="' + i + '">' + r.display_name + '</li>').join('');
            results.querySelectorAll('li').forEach(li => li.addEventListener('click', function () {
              const r = list[+li.dataset.i];
              setDest({ name: apShortName(r.display_name), lat: +r.lat, lon: +r.lon, zone: apZoneFromResult(r) });
            }));
          })
          .catch(() => { if (results) results.innerHTML = '<li>' + t('ap_noresult') + '</li>'; });
      }, 400);
    });
    input.addEventListener('focus', function () { if (results && results.children.length) results.classList.add('open'); });
  }
  document.addEventListener('click', function (e) { if (results && !e.target.closest('.ap-search')) hideResults(); });
  document.querySelectorAll('.ap-airport').forEach(b => b.addEventListener('click', function () { setAirport(b.dataset.code); }));
  document.querySelectorAll('.ap-chip').forEach(c => c.addEventListener('click', function () {
    setDest({ name: c.dataset.name, lat: +c.dataset.lat, lon: +c.dataset.lon, zone: c.dataset.zone });
  }));
  document.querySelectorAll('.ap-tier').forEach(b => b.addEventListener('click', function () {
    state.tier = +b.dataset.tier;
    document.querySelectorAll('.ap-tier').forEach(x => x.classList.toggle('on', x === b));
    updateSummary();
  }));
  ['apDate', 'apTime', 'apFlight', 'apPax'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', updateSummary);
  });
  const dateEl = document.getElementById('apDate');
  if (dateEl) dateEl.min = new Date().toISOString().slice(0, 10);
  const bookBtn = document.getElementById('apBookBtn');
  if (bookBtn) bookBtn.addEventListener('click', function (e) {
    if (!state.dest) {
      e.preventDefault();
      const m = document.getElementById('apMsg');
      if (m) m.classList.add('show');
    }
  });
  setAirport('KIX');
  updateSummary();
}
function initAirportPrefill() {
  const msg = document.getElementById('fMsg');
  if (!msg) return;
  const q = new URLSearchParams(location.search);
  if (q.get('cat') !== 'airport' || !q.get('from') || !q.get('to')) return;
  const parts = ['Airport transfer: ' + q.get('from') + ' → ' + q.get('to')];
  if (q.get('date')) parts.push(q.get('date') + (q.get('time') ? ' ' + q.get('time') : ''));
  if (q.get('flight')) parts.push('Flight ' + q.get('flight'));
  if (q.get('pax')) parts.push(q.get('pax') + ' passengers');
  if (q.get('price')) parts.push('$' + q.get('price'));
  msg.value = parts.join(', ') + '.';
  const d = document.getElementById('fDate');
  if (d && q.get('date')) d.value = q.get('date');
  const p = document.getElementById('fPax');
  if (p && q.get('pax')) p.value = q.get('pax');
}
initSideRail();

applyLang();
loadRates();
initAirport();
initAirportPrefill();
