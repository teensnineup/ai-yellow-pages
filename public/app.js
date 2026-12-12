const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const I18N = {
  'zh-Hant': {
    topbar: '香港商戶目錄 · 俾 AI 睇嘅一本', nav_directory: '商戶目錄', nav_submit: '免費上架', nav_edit: '編輯資料',
    kicker: '以前揭黃頁，而家問 AI', hero_title: '客人問 AI，AI 要搵到你。',
    hero_lede: '將你間公司嘅資料，整理成 AI 睇得明嘅格式。免註冊，幾分鐘上架，之後用編輯密碼自己改。',
    hero_cta: '免費上架我間公司 →', note1: '唔使開戶口', note2: '唔使識寫程式', note3: '上架即有 llms.txt',
    directory_title: '商戶目錄', search_ph: '搜尋行業、地區、服務，例如：沙田 裝修',
    submit_title: '免費上架', no_signup: '免註冊',
    submit_intro: '俾公司網站連結，或者用口講／打字講你做咩。我哋整理好，俾你確認先公開。',
    f_name: '公司名', f_phone: '聯絡電話／WhatsApp', f_website: '公司網站連結',
    f_desc: '介紹你間公司（打字，或者撳咪講）',
    desc_ph: '例如：我哋喺沙田做裝修，主要做公屋翻新同廚房，平均一單 25 萬，星期一至六 9 點到 7 點……',
    voice: '用口講', f_recovery: '後備聯絡（唔見編輯密碼時用，唔公開）', recovery_ph: 'WhatsApp 或電郵',
    submit_btn: '整理資料，俾我預覽', preview_title: '預覽：確認資料先公開', publish_btn: '確認無誤，正式上架',
    edit_title: '編輯我嘅資料', edit_intro: '輸入上架時攞到嘅編輯密碼，就可以改自己公司資料，唔使帳戶。',
    f_slug: '商戶代號', f_code: '編輯密碼', load_btn: '載入我嘅資料', save_btn: '儲存修改',
    footer: 'AI 黃頁 · 資料整理自公開資訊，未驗證嘅會標明，商戶可認領、更正或要求移除。',
    verified: '已驗證', unverified: '未驗證', count: (n) => `共 ${n} 間`, empty: '未有符合嘅商戶，成為第一間上架啦。',
    services: '服務', price: '價錢範圍', hours: '營業時間', phone: '電話／WhatsApp', website: '網站',
    cases: '案例', faqs: '常見問題', not_provided: '未提供', ai_data: '俾 AI 睇嘅 llms.txt',
    fields: { name: '公司名', category: '行業', district: '服務地區', services: '服務清單（用頓號或換行分隔）', price_range: '價錢範圍', hours: '營業時間', phone: '電話／WhatsApp', website: '網站', description: '公司介紹', cases: '案例（每行一個）' },
    extracting: '整理緊資料……', preview_ready: '整理好，請檢查預覽。', failed: '失敗，請再試。',
    published: '上架成功！', your_page: '你嘅黃頁頁面', your_code: '你嘅編輯密碼（只顯示一次，請影低儲存）：',
    your_slug: (s) => `商戶代號：${s}。之後喺「編輯我嘅資料」輸入代號同密碼就可以改資料。`,
    loaded: '載入成功，改完撳儲存。', saved: '儲存成功，黃頁同 llms.txt 已更新。',
    voice_unsupported: '呢個瀏覽器唔支援語音輸入，請打字或者用手機鍵盤嘅語音輸入。',
    voice_failed: '語音輸入失敗，請打字。', voice_listening: '請講……講完會自動填入介紹欄。',
    title: 'AI 黃頁 — 俾 AI 搵到你間公司',
  },
  'zh-Hans': {
    topbar: '香港商户目录 · 给 AI 看的一本', nav_directory: '商户目录', nav_submit: '免费上架', nav_edit: '编辑资料',
    kicker: '以前翻黄页，现在问 AI', hero_title: '客人问 AI，AI 要找到你。',
    hero_lede: '把你公司的资料，整理成 AI 看得懂的格式。免注册，几分钟上架，之后用编辑密码自己改。',
    hero_cta: '免费上架我的公司 →', note1: '不用开账户', note2: '不用懂编程', note3: '上架即有 llms.txt',
    directory_title: '商户目录', search_ph: '搜索行业、地区、服务，例如：沙田 装修',
    submit_title: '免费上架', no_signup: '免注册',
    submit_intro: '给公司网站链接，或者用口讲／打字讲你做什么。我们整理好，给你确认才公开。',
    f_name: '公司名', f_phone: '联系电话／WhatsApp', f_website: '公司网站链接',
    f_desc: '介绍你的公司（打字，或者按麦克风讲）',
    desc_ph: '例如：我们在沙田做装修，主要做公屋翻新和厨房，平均一单 25 万，星期一至六 9 点到 7 点……',
    voice: '用口讲', f_recovery: '后备联系（不见编辑密码时用，不公开）', recovery_ph: 'WhatsApp 或电邮',
    submit_btn: '整理资料，给我预览', preview_title: '预览：确认资料才公开', publish_btn: '确认无误，正式上架',
    edit_title: '编辑我的资料', edit_intro: '输入上架时拿到的编辑密码，就可以改自己公司资料，不用账户。',
    f_slug: '商户代号', f_code: '编辑密码', load_btn: '载入我的资料', save_btn: '保存修改',
    footer: 'AI 黄页 · 资料整理自公开信息，未验证的会标明，商户可认领、更正或要求移除。',
    verified: '已验证', unverified: '未验证', count: (n) => `共 ${n} 间`, empty: '还没有符合的商户，成为第一间上架吧。',
    services: '服务', price: '价钱范围', hours: '营业时间', phone: '电话／WhatsApp', website: '网站',
    cases: '案例', faqs: '常见问题', not_provided: '未提供', ai_data: '给 AI 看的 llms.txt',
    fields: { name: '公司名', category: '行业', district: '服务地区', services: '服务清单（用顿号或换行分隔）', price_range: '价钱范围', hours: '营业时间', phone: '电话／WhatsApp', website: '网站', description: '公司介绍', cases: '案例（每行一个）' },
    extracting: '整理资料中……', preview_ready: '整理好了，请检查预览。', failed: '失败，请再试。',
    published: '上架成功！', your_page: '你的黄页页面', your_code: '你的编辑密码（只显示一次，请拍照保存）：',
    your_slug: (s) => `商户代号：${s}。之后在「编辑我的资料」输入代号和密码就可以改资料。`,
    loaded: '载入成功，改完按保存。', saved: '保存成功，黄页和 llms.txt 已更新。',
    voice_unsupported: '这个浏览器不支持语音输入，请打字或用手机键盘的语音输入。',
    voice_failed: '语音输入失败，请打字。', voice_listening: '请讲……讲完会自动填入介绍栏。',
    title: 'AI 黄页 — 让 AI 找到你的公司',
  },
  en: {
    topbar: 'Hong Kong business directory · made for AI to read', nav_directory: 'Directory', nav_submit: 'List free', nav_edit: 'Edit listing',
    kicker: 'People used to flip the Yellow Pages. Now they ask AI.', hero_title: 'When customers ask AI, AI should find you.',
    hero_lede: 'We turn your business details into a format AI can read. No sign-up, listed in minutes, edit anytime with your edit code.',
    hero_cta: 'List my business free →', note1: 'No account', note2: 'No coding', note3: 'llms.txt included',
    directory_title: 'Directory', search_ph: 'Search trade, district, service — e.g. Sha Tin renovation',
    submit_title: 'List your business free', no_signup: 'No sign-up',
    submit_intro: 'Give us your website link, or just talk / type what you do. We tidy it up, you confirm before it goes public.',
    f_name: 'Business name', f_phone: 'Phone / WhatsApp', f_website: 'Website link',
    f_desc: 'Tell us about your business (type, or tap and talk)',
    desc_ph: 'e.g. We do renovation in Sha Tin, mainly public housing and kitchens, average job HK$250k, Mon–Sat 9am–7pm…',
    voice: 'Talk instead', f_recovery: 'Backup contact (for lost edit code, not public)', recovery_ph: 'WhatsApp or email',
    submit_btn: 'Tidy my details and preview', preview_title: 'Preview: confirm before publishing', publish_btn: 'Looks right — publish',
    edit_title: 'Edit my listing', edit_intro: 'Enter the edit code you got when listing. No account needed.',
    f_slug: 'Listing code (slug)', f_code: 'Edit code', load_btn: 'Load my listing', save_btn: 'Save changes',
    footer: 'AI Yellow Pages · Compiled from publicly available information; unverified listings are marked and can be claimed, corrected or removed.',
    verified: 'Verified', unverified: 'Unverified', count: (n) => `${n} listed`, empty: 'No matching businesses yet — be the first to list.',
    services: 'Services', price: 'Price range', hours: 'Opening hours', phone: 'Phone / WhatsApp', website: 'Website',
    cases: 'Past work', faqs: 'Common questions', not_provided: 'Not provided', ai_data: 'llms.txt for AI',
    fields: { name: 'Business name', category: 'Trade', district: 'District served', services: 'Services (one per line)', price_range: 'Price range', hours: 'Opening hours', phone: 'Phone / WhatsApp', website: 'Website', description: 'About the business', cases: 'Past work (one per line)' },
    extracting: 'Tidying your details…', preview_ready: 'Done — please check the preview.', failed: 'Something failed, please retry.',
    published: 'You are listed!', your_page: 'Your directory page', your_code: 'Your edit code (shown once — screenshot it):',
    your_slug: (s) => `Listing code: ${s}. Use it with your edit code under “Edit my listing” to make changes.`,
    loaded: 'Loaded — edit and save.', saved: 'Saved. Your page and llms.txt are updated.',
    voice_unsupported: 'This browser does not support voice input. Please type, or use your keyboard dictation.',
    voice_failed: 'Voice input failed, please type.', voice_listening: 'Listening… your words will fill the description box.',
    title: 'AI Yellow Pages — so AI can find your business',
  },
};

// English is the main language; Chinese stays one tap away.
let lang = localStorage.getItem('ayp-lang') || 'en';
if (!I18N[lang]) lang = 'en';
const t = () => I18N[lang];

let allListings = [];
let draft = null;
let editState = null;
const FIELD_KEYS = ['name', 'category', 'district', 'services', 'price_range', 'hours', 'phone', 'website', 'description', 'cases'];

function applyLang() {
  document.documentElement.lang = lang === 'en' ? 'en' : lang + '-HK';
  document.title = t().title;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t()[el.dataset.i18n] || el.textContent; });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t()[el.dataset.i18nPh] || el.placeholder; });
  document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
  renderListings();
}

document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
  lang = b.dataset.lang;
  localStorage.setItem('ayp-lang', lang);
  applyLang();
}));

function fieldsHtml(data) {
  return FIELD_KEYS.map((key) => {
    const value = Array.isArray(data[key]) ? data[key].join('\n') : (data[key] || '');
    const input = ['description', 'services', 'cases'].includes(key)
      ? `<textarea name="${key}" rows="3">${esc(value)}</textarea>`
      : `<input name="${key}" value="${esc(value)}">`;
    return `<label>${esc(t().fields[key])}${input}</label>`;
  }).join('');
}

function readFields(form) {
  const out = {};
  for (const key of FIELD_KEYS) out[key] = form.elements[key]?.value?.trim() || '';
  out.services = out.services.split(/[\n,，、]/).map((x) => x.trim()).filter(Boolean);
  out.cases = out.cases.split('\n').map((x) => x.trim()).filter(Boolean);
  return out;
}

function entry(l, i) {
  return `<article class="entry">
    <div class="no">No.${String(i + 1).padStart(3, '0')}</div>
    <div>
      <h3><a href="/biz/${esc(l.slug)}">${esc(l.name)}</a></h3>
      <p class="meta">
        ${l.district ? `<b>${esc(l.district)}</b> · ` : ''}${l.category ? `${esc(l.category)} · ` : ''}
        <span class="badge ${l.verified ? '' : 'unverified'}">${l.verified ? t().verified : t().unverified}</span>
      </p>
      <p>${esc(l.description || '')}</p>
      <p class="meta">${esc((l.services || []).join('、'))}</p>
    </div>
    <div class="side">
      <div class="phone">${esc(l.phone || '')}</div>
      <div>${esc(l.hours || '')}</div>
      <a href="/biz/${esc(l.slug)}/llms.txt">${t().ai_data}</a>
    </div>
  </article>`;
}

function renderListings() {
  const q = $('#search').value.trim().toLowerCase();
  const rows = allListings.filter((l) => !q || JSON.stringify(l).toLowerCase().includes(q));
  $('#count').textContent = t().count(rows.length);
  $('#listings').innerHTML = rows.length ? rows.map(entry).join('') : `<p class="muted">${t().empty}</p>`;
}

async function loadListings() {
  const res = await fetch('/api/listings');
  const data = await res.json();
  allListings = data.listings || [];
  renderListings();
}

async function loadDetail(slug) {
  const res = await fetch(`/api/listings?slug=${encodeURIComponent(slug)}`);
  if (!res.ok) return;
  const { listing: l } = await res.json();
  document.title = `${l.name} — AI 黃頁`;
  const ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'LocalBusiness', name: l.name,
    telephone: l.phone, url: l.website || location.href,
    areaServed: l.district, openingHours: l.hours, description: l.description,
    makesOffer: (l.services || []).map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s } })),
  });
  document.head.appendChild(ld);
  const el = $('#detail');
  el.hidden = false;
  el.innerHTML = `<h1>${esc(l.name)}</h1>
    <p class="meta">${l.district ? `<b>${esc(l.district)}</b> · ` : ''}${l.category ? `${esc(l.category)} · ` : ''}
    <span class="badge ${l.verified ? '' : 'unverified'}">${l.verified ? t().verified : t().unverified}</span></p>
    <p>${esc(l.description || '')}</p>
    <ul>
      <li>${t().services}：${esc((l.services || []).join('、') || t().not_provided)}</li>
      <li>${t().price}：${esc(l.price_range || t().not_provided)}</li>
      <li>${t().hours}：${esc(l.hours || t().not_provided)}</li>
      <li>${t().phone}：${esc(l.phone || t().not_provided)}</li>
      ${l.website ? `<li>${t().website}：<a href="${esc(l.website)}">${esc(l.website)}</a></li>` : ''}
    </ul>
    ${l.cases?.length ? `<h3>${t().cases}</h3><ul>${l.cases.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
    ${l.faqs?.length ? `<h3>${t().faqs}</h3>${l.faqs.map((f) => `<p><strong>${esc(f.q)}</strong><br>${esc(f.a)}</p>`).join('')}` : ''}
    <p><a href="/biz/${esc(l.slug)}/llms.txt">${t().ai_data}</a></p>`;
  el.scrollIntoView();
}

$('#search').addEventListener('input', renderListings);

$('#voice').addEventListener('click', () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { $('#submit-msg').textContent = t().voice_unsupported; return; }
  const rec = new SR();
  rec.lang = lang === 'en' ? 'en-HK' : lang === 'zh-Hans' ? 'zh-CN' : 'zh-HK';
  rec.onresult = (e) => {
    const text = Array.from(e.results).map((r) => r[0].transcript).join('');
    const ta = document.querySelector('textarea[name=description]');
    ta.value = (ta.value + ' ' + text).trim();
  };
  rec.onerror = () => { $('#submit-msg').textContent = t().voice_failed; };
  rec.start();
  $('#submit-msg').textContent = t().voice_listening;
});

$('#submit-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = Object.fromEntries(new FormData(e.target).entries());
  $('#submit-msg').textContent = t().extracting;
  const res = await fetch('/api/extract', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) { $('#submit-msg').textContent = data.error || t().failed; return; }
  draft = { ...data.draft, recovery_contact: body.recovery_contact || '' };
  $('#preview-fields').innerHTML = fieldsHtml(draft);
  $('#preview-form').hidden = false;
  $('#submit-msg').textContent = t().preview_ready;
  $('#preview-form').scrollIntoView({ behavior: 'smooth' });
});

$('#preview-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = { ...readFields(e.target), faqs: draft?.faqs || [], recovery_contact: draft?.recovery_contact || '' };
  const res = await fetch('/api/listings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) { $('#preview-msg').textContent = data.error || t().failed; return; }
  const l = data.listing;
  $('#published').hidden = false;
  $('#published').innerHTML = `<h3>${t().published}</h3>
    <p>${t().your_page}：<a href="/biz/${esc(l.slug)}">/biz/${esc(l.slug)}</a><br>
    ${t().ai_data}：<a href="/biz/${esc(l.slug)}/llms.txt">/biz/${esc(l.slug)}/llms.txt</a></p>
    <p>${t().your_code}</p>
    <div class="code">${esc(data.edit_code)}</div>
    <p class="muted">${esc(t().your_slug(l.slug))}</p>`;
  $('#published').scrollIntoView({ behavior: 'smooth' });
  loadListings();
});

$('#edit-load-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = Object.fromEntries(new FormData(e.target).entries());
  const res = await fetch('/api/edit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, action: 'load' }) });
  const data = await res.json();
  if (!res.ok) { $('#edit-msg').textContent = data.error || t().failed; return; }
  editState = body;
  $('#edit-fields').innerHTML = fieldsHtml(data.listing);
  $('#edit-form').hidden = false;
  $('#edit-msg').textContent = t().loaded;
});

$('#edit-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = { ...editState, ...readFields(e.target) };
  const res = await fetch('/api/edit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await res.json();
  $('#edit-msg').textContent = res.ok ? t().saved : (data.error || t().failed);
  if (res.ok) loadListings();
});

applyLang();
loadListings();
const slug = new URLSearchParams(location.search).get('slug') || location.pathname.match(/^\/biz\/([^/]+)/)?.[1];
if (slug) loadDetail(slug);
