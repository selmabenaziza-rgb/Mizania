// Screens and what happens when people press things.
{
const ICON = {
  tag: 'M3 12V4h8l10 10-8 8zM7.5 8h.01',
  home: 'M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6', bolt: 'M13 2L4 14h7l-1 8 9-12h-7z', basket: 'M3 9h18l-2 11H5zM8 9l4-6 4 6M9 13v3M15 13v3', care: 'M10 3h4v4h-4zM8 7h8l1 4v10H7V11zM7 15h10', clean: 'M12 3v9M8 12h8l2 9H6zM10 21v-4M14 21v-4', bus: 'M5 4h14v13H5zM5 11h14M8 17v3M16 17v3M8 14h.01M16 14h.01', heart: 'M12 20S4 15 4 9a4 4 0 0 1 8-1.5A4 4 0 0 1 20 9c0 6-8 11-8 11z', sprout: 'M12 21v-9M12 12C12 8 9 5 4 5c0 5 3 7 8 7zM12 14c0-3 3-6 8-6 0 4-3 6-8 6z', cal: 'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4', people: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 11a3.5 3.5 0 0 0 0-7M18 15c2.5.5 4 2.5 4 6', person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.5-6 8-6s8 2 8 6', wallet: 'M18 9V5H5a2 2 0 0 0 0 4h16v11H5a2 2 0 0 1-2-2V7M17 14.5h.01', target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', check: 'M5 12.5l4.5 4.5L19 7', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', bowl: 'M3 11h18a9 9 0 0 1-18 0zM9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4', swap: 'M4 8h15l-3-3M20 16H5l3 3', back: 'M19 12H5M11 6l-6 6 6 6', fwd: 'M5 12h14M13 6l6 6-6 6', key: 'M8 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 11h9v4M17 11v3', car: 'M3 16v-4l3-6h12l3 6v4zM3 12h18M6 16v3M18 16v3', walk: 'M13 5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM9 21l3-7 3 3v4M8 12l2-4h3l2 3h3M12 14l1-6', moon: 'M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z', card: 'M3 6h18v13H3zM3 10h18M7 15h4', leaf: 'M5 19C4 10 10 4 20 4c0 10-6 16-15 15zM5 19l8-8', chat: 'M4 5h16v11H10l-5 4v-4H4z', spin: 'M12 3a9 9 0 1 0 9 9', lock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5'
};
const ic = (n, s = 20, c = '') => `<svg class="i ${c}" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24"><path d="${ICON[n]}"/></svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CAT = { rent: ['cRent', 'home', '#003D20'], bills: ['cBills', 'bolt', '#006233'], debt: ['cDebt', 'card', '#0F7040'], food: ['cFood', 'basket', '#1B8050'], care: ['cCare', 'care', '#4A9E72'], home: ['cHome', 'clean', '#7DBB98'], move: ['cMove', 'bus', '#A0CDB3'], health: ['cHealth', 'heart', '#BFDDCB'], save: ['cSave', 'sprout', '#DCEDE2'] };
const STEPS = [['sIncome', 'wallet', 'qIncome', 'hIncome'], ['sPeople', 'people', 'qPeople', 'hPeople'], ['sHome', 'home', 'qHome', 'hHome'], ['sBills', 'bolt', 'qBills', 'hBills'], ['sFood', 'bowl', 'qFood', 'hFood'], ['sTaste', 'heart', 'qTaste', 'hTaste'], ['sQual', 'tag', 'qQual', 'hQual'], ['sCare', 'care', 'qCare', 'hCare'], ['sMove', 'bus', 'qMove', 'hMove'], ['sGoal', 'target', 'qGoal', 'hGoal']];
const OPT = {
  payday: [['paystart', 'cal'], ['paymid', 'cal'], ['payend', 'cal'], ['payvary', 'swap']], home: [['rented', 'key'], ['owned', 'home'], ['family', 'people']], eat: [['every', 'bowl'], ['most', 'basket'], ['half', 'swap']],
  avoid: [['redmeat', 'leaf'], ['fish', 'leaf'], ['dairy', 'leaf'], ['gluten', 'leaf'], ['sugar', 'heart'], ['salt', 'heart']], care: [['hair', 'care'], ['skin', 'care'], ['makeup', 'person'], ['shaving', 'person'], ['perfume', 'care'], ['period', 'heart']],
  likes: [['lkchicken', 'bowl'], ['lkmeat', 'bowl'], ['lkfish', 'bowl'], ['lkeggs', 'bowl'], ['lkpulses', 'bowl'], ['lkveg', 'leaf'], ['lkpasta', 'bowl'], ['lksemolina', 'bowl']], style: [['mix', 'swap'], ['trad', 'home'], ['quick', 'bolt']],
  dislikes: ['sardines', 'tuna', 'eggs', 'lentils', 'chickpeas', 'beans', 'splitpeas', 'courgettes', 'turnips', 'peppers', 'greenbeans', 'olives'].map(x => [x, 'minus']),
  foodq: [['low', 'wallet', 'fqlow'], ['mid', 'check', 'fqmid'], ['top', 'sprout', 'fqtop']], careq: [['low', 'wallet', 'cqlow'], ['mid', 'check', 'cqmid'], ['top', 'care', 'cqtop']],
  level: [['basic', 'check'], ['some', 'care'], ['lot', 'heart']], move: [['bus', 'bus'], ['car', 'car'], ['taxi', 'car'], ['walk', 'walk']], goal: [['save', 'sprout', 'gsave'], ['debt', 'card', 'gdebt'], ['ramadan', 'moon', 'gramadan'], ['early', 'target', 'gearly']]
};
const MANY = { avoid: 1, care: 1, likes: 1, dislikes: 1 };
// Everyday products people know the price of: id, how many units one purchase is, wording.
const PAY = [['chicken', 1, 'payKg'], ['beef', 1, 'payKg'], ['potatoes', 1, 'payKg'], ['eggs', 30, 'payTray'], ['coffee', 0.25, 'pay250'], ['shampoo', 1, 'payOne']];
const BLANK = { income: 0, other: 0, payday: 'paystart', adults: 1, children: 0, babies: 0, wilaya: '', home: 'rented', rent: 0, energy: 1700, net: 4000, loan: 0, eat: 'every', eatout: 0, avoid: [], likes: [], style: 'mix', dislikes: [], foodq: 'mid', careq: 'mid', care: [], level: 'some', move: 'bus', fuel: 3000, health: 1000, goal: 'save' };

const now = () => new Date(), ymOf = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
const shift = (ym, n) => { const [y, m] = ym.split('-').map(Number); return ymOf(new Date(y, m - 1 + n, 1)); };
// Near the end of a month a new plan starts with the next one.
const firstMonth = () => now().getDate() > 20 ? shift(ymOf(now()), 1) : ymOf(now());

const S = { lang: 'en', view: 'loading', step: 0, draft: null, profile: null, own: {}, ym: '', month: {}, day: 1, ai: { on: false, search: false }, where: '', edit: '', note: '', ask: { text: '', busy: false, msg: '' }, undo: null, menuBusy: false, menuMsg: '', check: { group: '', busy: false, list: null, msg: '' }, saved: true, need: false, amount: '', cat: 'food' };
const app = document.getElementById('app');

// ---------- wording and numbers
const li = () => ({ en: 0, fr: 1, ar: 2 }[S.lang]);
const t = (k, v = {}) => T[k][li()].replace(/\{(\w)\}/g, (_, x) => v[x] ?? '');
const n0 = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, S.lang === 'en' ? ',' : '\u202f');
const da = n => S.lang === 'ar' ? `\u2067${n0(n)}\u00a0دج\u2069` : `${n0(n)}\u00a0DA`;
const nameOf = o => o.name[S.lang] || o.name.en;
const mName = (ym = S.ym) => MONTHS[S.lang][+ym.split('-')[1] - 1];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const qty = (q, unit) => unit === 'kg' && q < 1 ? `${Math.round(q * 1000)} ${['g', 'g', 'غ'][li()]}` : `${String(q).replace('.', S.lang === 'en' ? '.' : ',')} ${(q > 1 && !(S.lang === 'ar' && q > 10) ? UNITS : UNIT1)[unit][li()]}`;
const digits = s => Math.min(9999999, Number(String(s).replace(/[\u0660-\u0669]/g, d => d.charCodeAt(0) - 0x660).replace(/\D/g, '')) || 0);
const peopleText = p => { const n = Engine.people(p); return n === 1 ? t('uOne') : S.lang === 'ar' && n === 2 ? 'شخصين' : S.lang === 'ar' && n > 10 ? n + ' شخصًا' : t('uPerson', { n }); };

// ---------- the plan
let fitMemo = { key: '' };
const FIT = (p = S.profile, ym = S.ym) => { const key = JSON.stringify([p, ym, S.own]); return fitMemo.key === key ? fitMemo.v : (fitMemo = { key, v: Engine.fit(p, ym, S.own) }).v; };
const PR = (p, ym) => FIT(p, ym).own;
const P = () => Engine.plan(S.profile, S.ym, S.month, PR());
const spentOf = () => { const s = {}; for (const e of S.month.log || []) s[e.cat] = (s[e.cat] || 0) + e.amt; for (const [id, c] of Object.entries(S.month.got || {})) { const k = Engine.byId[id]?.group === 'home' ? 'home' : 'food'; s[k] = (s[k] || 0) + c; } return s; };
const saveProfile = () => Store.save('profile', { v: 1, lang: S.lang, profile: S.profile, own: S.own });
// Every change to a month goes through here, so it is saved and its meals stay put.
function edit(fn, keepMenu = true) {
  if (keepMenu && !S.month.menu) S.month.menu = P().menu;
  fn(S.month);
  Store.save('m-' + S.ym, S.month);
}

async function openMonth(ym) {
  const m = await Store.get('m-' + ym);
  S.ym = ym; S.month = m || {}; S.day = ym === ymOf(now()) ? now().getDate() : 1; S.edit = ''; S.undo = null; S.ask.msg = ''; S.menuMsg = '';
  // Prices may have moved since the meals were chosen: swap the dearest ones if the month no longer fits.
  if (S.profile && S.month.menu) { const r = P(); if (r.short) S.month.menu = Engine.checkMenu(S.profile, ym, r.menu, r.foodRoom, PR(), S.month.custom); }
}

// ---------- pieces
const moneyField = (id, val, attrs = '') => `<span class="da"><input class="field num" id="${id}" type="text" inputmode="numeric" autocomplete="off" value="${val ? n0(val) : attrs.includes('data-q') ? '0' : ''}" ${attrs}><i>${S.lang === 'ar' ? 'دج' : 'DA'}</i></span>`;
const num = (k, hint) => `<label class="f" for="q-${k}">${t(k)}${hint ? `<small>${hint}</small>` : ''}${moneyField('q-' + k, S.draft[k], `data-q="${k}"`)}</label>`;
const choice = (k, label = k) => `<div role="group" aria-label="${esc(t(label))}"><p><b style="font-weight:500">${t(label)}</b></p>${MANY[k] ? `<p class="mut sm">${t('many')}</p>` : ''}<div class="grid">${OPT[k].map(([v, icon, key]) => { const on = MANY[k] ? S.draft[k].includes(v) : S.draft[k] === v; return `<button type="button" class="opt" aria-pressed="${on}" data-a="pick" data-k="${k}" data-v="${v}">${ic(on ? 'check' : icon, 22)}<span>${T[key || v] ? t(key || v) : nameOf(Engine.byId[v])}</span></button>`; }).join('')}</div></div>`;
const payField = ([id, f, u]) => {
  const d = S.draft, x = Engine.byId[id], val = d.pay?.[id] ?? Math.round(Engine.pricesFor(S.own, d.foodq, d.careq)[id] * f);
  return `<label class="f" for="pay-${id}"><span>${nameOf(x)}, ${t(u)}</span><small>${t('payRange', { a: da(x.low * f), b: da(x.top * f) })}</small>${moneyField('pay-' + id, val, `data-pay="${id}"`)}</label>`;
};
const count = k => `<div class="count"><div><p style="font-weight:500">${t(k)}</p><p class="mut sm">${t(k + 'H')}</p></div><div><button type="button" class="sq s" aria-label="${esc(t('fewer') + ': ' + t(k))}" data-a="cnt" data-k="${k}" data-v="-1">${ic('minus')}</button><output>${S.draft[k]}</output><button type="button" class="sq s" aria-label="${esc(t('more') + ': ' + t(k))}" data-a="cnt" data-k="${k}" data-v="1">${ic('plus')}</button></div></div>`;
const langSel = () => `<select class="lang" id="lang" aria-label="${t('language')}"><option value="ar"${S.lang === 'ar' ? ' selected' : ''}>العربية</option><option value="fr"${S.lang === 'fr' ? ' selected' : ''}>Français</option><option value="en"${S.lang === 'en' ? ' selected' : ''}>English</option></select>`;
const logo = a => `<button type="button" class="logo" data-a="${a}">${ic('sprout', 26)}Mizania</button>`;

function shell(active, body) {
  const nav = [['plan', 'wallet'], ['meals', 'bowl'], ['groceries', 'basket'], ['cosmetics', 'care']].map(([v, i]) => `<a href="#${v}"${v === active ? ' aria-current="page"' : ''}>${ic(i)}<span>${t(v)}</span></a>`).join('');
  return `<header class="top"><div>${logo('goplan')}<nav class="nav" aria-label="Mizania">${nav}</nav><div class="right"><a class="me" href="#answers" aria-label="${t('answers')}">${ic('person')}<span>${t('answers')}</span></a>${langSel()}</div></div></header>
<main class="page">${S.saved ? '' : `<p class="note" role="status">${t('saveError')}</p>`}${body}</main><footer class="foot">${t('footer')}${S.where === 'local' ? '<br>' + t('localOnly') : ''}</footer>`;
}

// ---------- screens
const V = {};
V.loading = () => `<div class="center" role="status">${ic('sprout', 40)}<p>${t('loading')}</p></div>`;
V.error = () => `<div class="center" role="alert"><p>${t('loadError')}</p><button type="button" class="btn" data-a="reload">${t('retry')}</button></div>`;

V.welcome = () => {
  const b = [['home', [t('cRent'), t('cBills')].join(' + '), 34700, 43, '#fff'], ['basket', t('cFood'), 25400, 32, '#D9ECDF'], ['bus', [t('cMove'), t('cHealth')].join(' + '), 9900, 12, '#B4D8C1'], ['care', t('cCare'), 4000, 5, '#8FC5A4'], ['sprout', t('cSave'), 6000, 8, '#6DB189']];
  return `<div class="split"><div class="hello"><div class="bar1">${logo('none')}${langSel()}</div>
<div class="mid"><div><h1 tabindex="-1">${t('tagline')}</h1><p class="lead">${t('intro')}</p></div><button type="button" class="btn" data-a="start">${t('start')}${ic('fwd', 20, 'flip')}</button><p class="icp">${ic('chat', 22)}<span>${t('startNote')}</span></p></div>
<p class="icp sm">${ic('lock', 20)}<span>${t(S.where === 'local' ? 'localOnly' : 'privacy')}</span></p></div>
<div class="show"><p class="t"><span>${t('monthOn')}</span><b class="num">${da(80000)}</b></p><div class="blocks">${b.map(([i, l, a, g, c]) => `<div style="flex:${g} 1 48px;background:${c}"><span>${ic(i, 22)}${l}</span><span class="num" style="font-weight:400">${da(a)}</span></div>`).join('')}</div><p class="sm pale">${t('exampleNote')}</p></div></div>`;
};

function aside() {
  const d = S.draft, s = S.step, rent = d.home === 'rented' ? d.rent : 0, tot = d.income + d.other, k = [s >= 2 ? rent : 0, s >= 3 ? d.energy + d.net + d.loan : 0, s >= 8 ? d.fuel + d.health : 0], left = tot - k[0] - k[1] - k[2], pc = x => (tot ? Math.min(100, x / tot * 100) : 0) + '%';
  return `<p class="big num">${da(Math.abs(left))}</p><p class="pale">${t(left < 0 ? 'shortFixed' : k[0] + k[1] + k[2] ? 'leftFixed' : 'toPlan')}</p><div class="qbar" aria-hidden="true"><i style="width:${pc(k[0])};background:#003D20"></i><i style="width:${pc(k[1])};background:#1B8050"></i><i style="width:${pc(k[2])};background:#7DBB98"></i></div>`;
}
V.answers = () => {
  const d = S.draft, s = S.step, r = RENTS[d.wilaya] || RENTS.other;
  const body = [
    () => num('income') + num('other', t('zero')) + choice('payday'),
    () => `<div>${count('adults') + count('children') + count('babies')}</div>`,
    () => `<label class="f" for="q-wilaya">${t('wilaya')}<select class="field" id="q-wilaya"><option value="">${t('choose')}</option>${WILAYAS.map(([f, a]) => `<option value="${esc(f)}"${f === d.wilaya ? ' selected' : ''}>${S.lang === 'ar' ? a : esc(f)}</option>`).join('')}</select></label>` + choice('home') + (d.home === 'rented' ? num('rent', t(Engine.people(d) <= 2 ? 'rentHint2' : 'rentHint', { a: da(r[Engine.people(d) <= 2 ? 'f2' : 'f3'][1]), b: da(r[Engine.people(d) <= 2 ? 'f2' : 'f3'][2]) })) : ''),
    () => num('energy') + num('net') + num('loan', t('zero')),
    () => choice('eat') + (d.eat === 'every' ? '' : num('eatout')) + choice('avoid') + `<p class="mut sm">${t('health1')}</p>`,
    () => choice('likes') + choice('style') + choice('dislikes'),
    () => choice('foodq') + choice('careq') + `<div role="group" aria-label="${esc(t('payT'))}"><p><b style="font-weight:500">${t('payT')}</b></p><p class="mut sm">${t('payH')}</p></div><div class="grid">${PAY.filter(x => x[0] !== 'beef' || !d.avoid.includes('redmeat')).map(payField).join('')}</div>`,
    () => choice('care') + choice('level'),
    () => choice('move') + num('fuel') + num('health'),
    () => choice('goal')
  ];
  const names = k => d[k].map(x => (T[x] ? t(x) : nameOf(Engine.byId[x])).toLowerCase()).join(S.lang === 'ar' ? '، ' : ', '), sep = S.lang === 'ar' ? '، ' : ', ';
  const w = WILAYAS.find(x => x[0] === d.wilaya), val = () => [da(d.income + d.other) + sep + t(d.payday).toLowerCase(), peopleText(d), [w ? (S.lang === 'ar' ? w[1] : w[0]) : '', t(d.home), d.home === 'rented' ? da(d.rent) : ''].filter(Boolean).join(sep), da(d.energy + d.net + d.loan), t(d.eat) + (d.avoid.length ? '. ' + t('cookedSum', { x: names('avoid') }) : ''), [names('likes'), t(d.style).toLowerCase(), d.dislikes.length ? t('notSum', { x: names('dislikes') }) : ''].filter(Boolean).join('. '), t('fq' + d.foodq) + '. ' + t('cq' + d.careq), [names('care'), t(d.level).toLowerCase()].filter(Boolean).join('. '), t(d.move === 'bus' ? 'bus' : d.move) + sep + da(d.fuel + d.health), t(OPT.goal.find(x => x[0] === d.goal)[2])];
  const END = STEPS.length, inner = s < END ? `<p class="mut">${t('stepOf', { n: s + 1 })}</p><div><h1 tabindex="-1">${t(STEPS[s][2])}</h1><p class="mut" style="font-size:17px;margin-top:8px">${t(STEPS[s][3])}</p></div>${body[s]()}${S.need ? `<p role="alert" style="font-weight:500">${t('needIncome')}</p>` : ''}`
    : `<p class="mut">${t('allDone')}</p><div><h1 tabindex="-1">${t('review')}</h1><p class="mut" style="font-size:17px;margin-top:8px">${t('reviewH')}</p></div><div>${val().map((v, i) => `<div class="row" style="padding:10px 0"><span class="ic">${ic(STEPS[i][1], 22)}</span><div class="body" style="gap:0"><p class="mut sm">${t(STEPS[i][0])}</p><p style="font-weight:500">${esc(cap(v))}</p></div><button type="button" class="link" data-a="step" data-v="${i}" aria-label="${esc(t('change') + ': ' + t(STEPS[i][0]))}">${t('change')}</button></div>`).join('')}</div>`;
  return `<div class="split quiz"><aside><div style="display:flex;justify-content:space-between;gap:12px">${logo(S.profile ? 'goplan' : 'none')}${langSel()}</div><div id="aside">${aside()}</div><nav class="steps">${STEPS.map((x, i) => `<button type="button" data-a="step" data-v="${i}"${i === s ? ' aria-current="step"' : ''}>${ic(i < s ? 'check' : x[1], 22)}<span>${t(x[0])}</span></button>`).join('')}</nav></aside>
<main><div class="in">${inner}</div><div class="qnav"><div>${s || S.profile ? `<button type="button" class="btn2" data-a="qback">${ic('back', 20, 'flip')}${t('back')}</button>` : ''}</div>${s < END ? `<button type="button" class="btn" style="min-width:160px" data-a="qnext">${t('cont')}</button>` : `<button type="button" class="btn" data-a="make">${t('make')}</button>`}</div></main></div>`;
};

const aiMenuNote = () => S.menuBusy ? `<p class="note" role="status">${ic('spin', 20, 'spin')}${t('aiMenuBusy')}</p>` : S.menuMsg ? `<p class="note" role="status">${esc(S.menuMsg)}</p>` : '';
const fitNote = () => { const f = FIT(); return (f.lowered ? `<p class="note" role="status">${t(f.foodq === 'low' && f.careq === 'low' ? 'fitLow' : 'fitMid')}</p>` : '') + (S.profile.asked ? '' : `<div class="note"><span style="flex:1 1 200px">${t('newQ')}</span><button type="button" class="link" data-a="tastes">${t('newQb')}</button></div>`); };

V.plan = () => {
  const r = P(), sp = spentOf(), used = Object.values(sp).reduce((a, b) => a + b, 0), left = r.income - used, [, m] = S.ym.split('-').map(Number), last = Engine.daysIn(S.ym), base = Math.max(r.income, r.income + r.short), day = `${last} ${MONTHS[S.lang][m - 1]}`;
  const sub = { rent: t('dRent'), bills: t('dBills'), debt: t('dDebt'), food: t('dFood', { n: r.items.length }), care: t('dCare', { n: r.care.filter(c => c.on).length }), home: r.home.slice(0, 3).map(h => nameOf(Engine.byId[h.id])).join(S.lang === 'ar' ? '، ' : ', '), move: t('dMove'), health: t('dHealth'), save: t(OPT.goal.find(x => x[0] === S.profile.goal)[2]) };
  const rows = r.cats.map(k => {
    const a = r.amt[k], s = sp[k] || 0, w = a ? Math.min(100, s / a * 100) : 0, state = k === 'save' && !s ? '' : s > a ? t('over', { x: da(s - a) }) : a && s >= a ? t('paid') : t('left', { x: da(a - s) });
    const fixed = Engine.FIXED.includes(k), own = S.month.set && S.month.set[k] != null;
    const acts = S.edit === k ? `<form class="edit" data-f="amt" data-k="${k}">${moneyField('amt', a, `aria-label="${esc(t('editAmount'))}"`)}<button class="btn2">${t('ok')}</button><button type="button" class="link" data-a="edit" data-k="">${t('cancel')}</button></form>`
      : k === 'save' ? '' : `<div class="acts"><button type="button" class="link" data-a="edit" data-k="${k}" aria-label="${esc(t('editAmount') + ': ' + t(CAT[k][0]))}">${t('editAmount')}</button>${own ? `<button type="button" class="link" data-a="unset" data-k="${k}">${t('reset')}</button>` : ''}${fixed && s < a ? `<button type="button" class="link" data-a="paid" data-k="${k}">${t('markPaid')}</button>` : ''}</div>`;
    return `<div class="row"><span class="ic">${ic(CAT[k][1], 26)}</span><div class="body"><div class="two"><div><b>${t(CAT[k][0])}</b><p class="mut sm">${esc(sub[k])}</p></div><div class="end num"><b>${da(a)}</b><p class="mut sm"${s > a ? ' style="font-weight:600;color:var(--ink)"' : ''}>${state}</p></div></div><div class="bar th" aria-hidden="true"><i style="width:${w}%"></i></div>${acts}</div></div>`;
  }).join('');
  const log = (S.month.log || []).slice(-5).reverse();
  return shell('plan', `<div class="head"><div><div class="mon"><button type="button" class="sq s" data-a="mon" data-v="-1" aria-label="${t('prevMonth')}">${ic('back', 20, 'flip')}</button><h1 tabindex="-1">${cap(t('planOf', { m: mName() }))}</h1><button type="button" class="sq s" data-a="mon" data-v="1" aria-label="${t('nextMonth')}"${S.ym >= shift(ymOf(now()), 2) ? ' disabled' : ''}>${ic('fwd', 20, 'flip')}</button></div><p>${t('spentSoFar', { x: da(used) })}</p></div><div class="key xl"><b class="num">${da(Math.abs(left))}</b><p>${left < 0 ? t('beyond') : t('leftUntil', { d: day })}</p></div></div>
${aiMenuNote()}${fitNote()}
<div class="segs" role="img" aria-label="${esc(r.cats.map(k => t(CAT[k][0]) + ' ' + da(r.amt[k])).join(', '))}">${r.cats.filter(k => r.amt[k] > 0).map(k => `<div title="${esc(t(CAT[k][0]) + ', ' + da(r.amt[k]))}" style="width:${r.amt[k] / base * 100}%;background:${CAT[k][2]};color:${['rent', 'bills', 'debt', 'food'].includes(k) ? '#fff' : '#0B2A1A'}">${r.amt[k] / base > .045 ? ic(CAT[k][1], 24) : ''}</div>`).join('')}</div>
${r.short ? `<div class="alert" role="alert"><b>${t('shortT', { x: da(r.short) })}</b><p class="mut" style="margin-top:4px">${Object.keys(S.month.set || {}).length ? t('shortSet') : t('shortD', { f: da(r.foodMin) })}</p></div>` : ''}
<div class="cols"><section class="wide" aria-label="${t('plan')}">${rows}</section><div class="side">
<form class="panel" data-f="spend"><h2>${t('addSpend')}</h2><label class="f" for="cat">${t('whatFor')}<select class="field" id="cat">${r.cats.map(k => `<option value="${k}"${k === S.cat ? ' selected' : ''}>${t(CAT[k][0])}</option>`).join('')}</select></label><label class="f" for="amount">${t('amount')}<input class="field num" id="amount" type="text" inputmode="numeric" autocomplete="off" placeholder="${n0(1200)}" value="${esc(S.amount)}"></label><button class="btn">${ic('plus')}${t('addSpend')}</button><p class="mut sm" aria-live="polite">${esc(S.note || t('tickNote'))}</p>
${log.length ? `<h3 style="font-size:16px;font-weight:600">${t('recent')}</h3><div>${log.map(e => `<div class="two" style="display:flex;align-items:center;justify-content:space-between;gap:10px"><span class="sm">${t(CAT[e.cat]?.[0] || 'cFood')}</span><span class="num sm" style="margin-inline-start:auto">${da(e.amt)}</span><button type="button" class="link sm" data-a="unlog" data-v="${esc(e.id)}">${t('remove')}</button></div>`).join('')}</div>` : ''}</form>
<section class="stack"><h2>${t('ask')}</h2><form class="stack" data-f="ask"><input class="field" id="ask" maxlength="300" autocomplete="off" aria-label="${t('ask')}" placeholder="${esc(t('askPh'))}" value="${esc(S.ask.text)}"${S.ai.on ? '' : ' disabled'}><button class="btn"${S.ai.on && !S.ask.busy ? '' : ' disabled'}>${ic(S.ask.busy ? 'spin' : 'chat', 20, S.ask.busy ? 'spin' : '')}${t(S.ask.busy ? 'thinking' : 'send')}</button></form>
<div aria-live="polite">${S.ask.msg ? `<div class="note"><span style="flex:1 1 200px">${esc(S.ask.msg)}</span>${S.undo ? `<button type="button" class="link" data-a="undo">${t('undo')}</button>` : ''}</div>` : ''}</div>
${[['food', -2000, 'a1'], ['care', 1000, 'a2'], ['food', 3000, 'a3']].map(([k, v, l]) => `<button type="button" class="chip" data-a="quick" data-k="${k}" data-v="${v}">${ic(v < 0 ? 'minus' : 'plus', 18)}<span>${t(l)}</span></button>`).join('')}${S.ai.on ? '' : `<p class="mut sm">${t('aiOff')}</p>`}</section></div></div>`);
};

V.meals = () => {
  const r = P(), map = Engine.dishMap(S.month.custom), n = Engine.daysIn(S.ym), day = Math.min(S.day, n), nm = id => id && map[id] ? nameOf(map[id]) : t('outside'), first = Engine.dow(S.ym, 1), tail = (7 - (first + n) % 7) % 7;
  const one = (k, title) => { const id = r.menu[k][day - 1], d = map[id]; return `<div><div><p class="mut sm">${t(title)}</p><b>${esc(nm(id))}</b><p class="mut sm">${d ? esc(Object.keys(d.ing).filter(i => !(S.profile.dislikes || []).includes(i)).map(i => nameOf(Engine.byId[i])).join(S.lang === 'ar' ? '، ' : ', ')) : ''}</p></div>${d ? `<button type="button" class="btn2" data-a="swap" data-k="${k}" aria-label="${esc(t('swap') + ': ' + t(title))}">${ic('swap')}<span>${t('swap')}</span></button>` : ''}</div>`; };
  const cells = [...Array(n)].map((_, i) => { const d = i + 1, wd = Engine.dow(S.ym, d); return `<button type="button" class="day${wd === 5 ? ' fri' : ''}" aria-pressed="${d === day}" data-a="day" data-v="${d}"><b><span class="wd">${DAYS[S.lang][wd]} </span>${d}</b><span>${esc(nm(r.menu.l[i]))}</span><small>${esc(nm(r.menu.d[i]))}</small></button>`; }).join('');
  return shell('meals', `<div class="head"><div><h1 tabindex="-1">${cap(t('mealsOf', { m: mName() }))}</h1><p>${t('mealsH', { n: peopleText(S.profile), d: n })}</p></div><div class="key"><b>${t('perDay', { x: da(Math.round(r.amt.food / n / 10) * 10) })}</b><p>${t('fromFood', { x: da(r.amt.food) })}</p></div></div>
${aiMenuNote()}<section class="panel" aria-live="polite"><h2>${DAYS[S.lang][Engine.dow(S.ym, day)]} ${day} ${mName()}</h2><div class="meal">${one('l', 'lunch')}${one('d', 'dinner')}</div><p class="mut sm">${t('swapNote')}</p></section>
<div><div class="wk" aria-hidden="true">${DAYS[S.lang].map(d => `<span>${d}</span>`).join('')}</div><div class="cal">${'<i></i>'.repeat(first)}${cells}${'<i></i>'.repeat(tail)}</div></div>
${S.ai.on ? `<div><button type="button" class="btn2" data-a="aimenu"${S.menuBusy ? ' disabled' : ''}>${ic(S.menuBusy ? 'spin' : 'bowl', 20, S.menuBusy ? 'spin' : '')}${t(S.menuBusy ? 'thinking' : 'aiMenu')}</button></div>` : ''}`);
};

V.groceries = () => {
  const r = P(), got = S.month.got || {}, all = [...r.items, ...r.home], tot = l => l.reduce((a, x) => a + x.cost, 0), left = tot(all.filter(x => !(x.id in got)));
  const list = (l, a, b) => `<section><div class="ltitle"><div><h2>${t(a)}</h2><p class="mut sm">${t(b)}</p></div><p class="num" style="font-weight:600">${da(tot(l))}</p></div>${l.map(x => `<button type="button" class="item" aria-pressed="${x.id in got}" data-a="got" data-v="${x.id}" data-c="${x.cost}"><span class="box">${x.id in got ? ic('check', 16) : ''}</span><b class="nm">${nameOf(Engine.byId[x.id])}</b><span class="mut sm">${qty(x.qty, x.unit)}</span><span class="num pr">${da(x.cost)}</span></button>`).join('')}</section>`;
  return shell('groceries', `<div class="head"><div><h1 tabindex="-1">${cap(t('grocOf', { m: mName() }))}</h1><p>${t('grocH')}</p></div><div class="key"><b class="num">${t('toBuy', { x: da(left) })}</b><p>${t('bought', { a: all.filter(x => x.id in got).length, b: all.length })}</p></div></div><div class="bar" aria-hidden="true"><i style="width:${(1 - left / tot(all)) * 100}%"></i></div>
<div class="cols">${list(r.items.filter(x => x.group === 'stock'), 'once', 'onceH')}${list(r.items.filter(x => x.group === 'fresh'), 'fresh', 'freshH')}${list(r.home, 'homeL', 'homeH')}</div><div><a class="btn2" href="#prices">${ic('search')}${t('seePrices')}</a></div>`);
};

V.cosmetics = () => {
  const r = P(), free = r.amt.care - r.careUsed;
  const list = (l, a, b) => `<section><div class="ltitle"><div><h2>${t(a)}</h2><p class="mut sm">${t(b)}</p></div></div>${l.map(c => `<div class="item"><div class="nm"><b>${nameOf(Engine.byId[c.id])}</b><p class="mut sm">${qty(c.qty, Engine.byId[c.id].unit)}</p></div><span class="num">${da(c.cost)}</span><button type="button" class="tog" aria-pressed="${c.on}" data-a="care" data-v="${c.id}" aria-label="${esc(nameOf(Engine.byId[c.id]) + ', ' + t(c.on ? 'inPlan' : 'add'))}">${ic(c.on ? 'check' : 'plus', 18)}${t(c.on ? 'inPlan' : 'add')}</button></div>`).join('')}</section>`;
  return shell('cosmetics', `<div class="head"><div><h1 tabindex="-1">${t('cCare')}</h1><p>${t('careH')}</p></div><div><p class="mut sm" style="margin:0 0 6px;font-size:14px">${t('share')}</p><div class="mon"><button type="button" class="sq" data-a="share" data-v="-500" aria-label="${esc(t('fewer') + ' ' + da(500))}">${ic('minus')}</button><b class="num" aria-live="polite" style="min-width:128px;text-align:center;font-size:24px;font-weight:600">${da(r.amt.care)}</b><button type="button" class="sq" data-a="share" data-v="500" aria-label="${esc(t('more') + ' ' + da(500))}">${ic('plus')}</button></div></div></div>
<div class="stack"><div class="bar" aria-hidden="true"><i style="width:${r.amt.care ? Math.min(100, r.careUsed / r.amt.care * 100) : 0}%"></i></div><p aria-live="polite"><b style="font-weight:600">${t('chosen', { x: da(r.careUsed) })}</b> ${free < 0 ? t('cOver', { x: da(-free) }) : free ? t('cFree', { x: da(free) }) : t('cFull')}</p></div>
<div class="cols">${list(r.care.filter(c => c.tier < 2), 'essentials', 'essH')}${list(r.care.filter(c => c.tier >= 2), 'extras', 'extH')}</div><div><a class="btn2" href="#prices">${ic('search')}${t('seePrices')}</a></div>`);
};

const tierText = p => { const f = FIT(), q = ['care', 'home'].includes(p.group) ? f.careq : f.foodq; return q === 'low' && p.low !== p.price ? ' ' + t('tLow') : q === 'top' && p.top !== p.price ? ' ' + t('tTop') : ''; };
const srcText = p => S.own[p.id] ? t('yours') : p.src === 'est' ? t('estimate') + tierText(p) : `<a href="${SOURCES[p.src].url}">${esc(SOURCES[p.src].name)}</a> <span class="num">${SOURCES[p.src].date}</span>${tierText(p)}`;
V.prices = () => {
  const unit1 = u => UNIT1[u][li()], c = S.check;
  const grp = g => `<section><div class="ltitle"><h2>${t('g' + g)}</h2>${S.ai.search ? `<button type="button" class="link" data-a="check" data-v="${g}"${c.busy ? ' disabled' : ''}>${t('checkAi')}</button>` : ''}</div>
${c.group === g ? `<div class="note" role="status" style="margin-top:12px;display:block">${c.busy ? ic('spin', 20, 'spin') + ' ' + t('checking') : c.msg ? esc(c.msg) : `<b style="font-weight:600">${t('found', { n: c.list.length })}</b>${c.list.map(x => { const cur = Engine.priceOf(x.id, PR()), far = x.price > cur * 2 || x.price < cur / 2; return `<div class="item"><div class="nm"><b>${nameOf(Engine.byId[x.id])}</b><p class="mut sm"><a href="${esc(x.url)}">${esc(x.source)}</a> <span class="num">${esc(x.date)}</span></p>${far ? `<p class="sm" style="font-weight:500">${t('big')}</p>` : ''}</div><div class="num" style="text-align:end"><b>${da(x.price)}</b><p class="mut sm">${t('now', { x: da(cur) })}</p></div><button type="button" class="tog" aria-pressed="${S.own[x.id] === x.price}" data-a="use" data-v="${x.id}" data-c="${x.price}">${t(S.own[x.id] === x.price ? 'used' : 'use')}</button></div>`; }).join('')}`}</div>` : ''}
${PRICES.filter(p => p.group === g).map(p => `<div class="price"><div><label for="p-${p.id}" style="font-weight:500">${nameOf(p)}</label> <span class="mut sm">/ ${unit1(p.unit)}</span><p class="mut sm" id="s-${p.id}">${srcText(p)}</p></div>${moneyField('p-' + p.id, Engine.priceOf(p.id, PR()), `data-p="${p.id}"`)}</div>`).join('')}</section>`;
  return shell('', `<div class="head"><div><h1 tabindex="-1">${t('prices')}</h1><p>${t('pricesH')}</p>${S.ai.search ? `<p>${t('checkH')}</p>` : ''}</div></div><div class="cols">${['stock', 'fresh', 'care', 'home'].map(grp).join('')}</div>`);
};

// ---------- drawing
function render(top) {
  const a = document.activeElement, sel = a && a !== document.body && app.contains(a) ? a.id ? '#' + CSS.escape(a.id) : a.dataset.a ? `[data-a="${a.dataset.a}"]` + ['k', 'v'].filter(x => a.dataset[x] != null).map(x => `[data-${x}="${CSS.escape(a.dataset[x])}"]`).join('') : '' : '';
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  app.innerHTML = V[S.view]();
  if (top) { scrollTo(0, 0); app.querySelector('h1')?.focus({ preventScroll: true }); } else if (sel) app.querySelector(sel)?.focus({ preventScroll: true });
}
const VIEWS = ['plan', 'meals', 'groceries', 'cosmetics', 'prices', 'answers'];
function go(v) { location.hash = v; route(); }
function route() {
  if (['loading', 'error'].includes(S.view)) return;
  let v = location.hash.slice(1);
  if (!VIEWS.includes(v)) v = S.profile ? 'plan' : 'welcome';
  if (!S.profile && v !== 'answers') v = 'welcome';
  if (v === 'answers' && S.view !== 'answers') { S.draft = S.draft || { ...BLANK, ...JSON.parse(JSON.stringify(S.profile || {})) }; if (S.profile) S.step = STEPS.length; }
  S.view = v; S.edit = ''; render(true);
}
const aiError = e => ({ rate_limited: t('aiBusy'), not_granted: t('aiOff') }[e?.code] || t('aiFail'));

// ---------- changes
// Sets one category for this month, and refuses what would break the month.
function setAmount(k, v) {
  const before = P(), old = JSON.stringify(S.month);
  let msg = '';
  if (k === 'food' && v < before.foodMin) { v = before.foodMin; msg = t('foodFloor', { x: da(before.foodMin) }); }
  edit(m => { m.set = { ...m.set, [k]: v }; if (k === 'food') delete m.menu; }, k !== 'food');
  const r = P();
  if (r.short > before.short) { S.month = JSON.parse(old); Store.save('m-' + S.ym, S.month); return { ok: false, msg: t('tooMuch', { x: da(r.short) }) }; }
  if (k === 'food') edit(() => {});
  return { ok: true, msg: msg || t('done', { x: t('amtNow', { c: t(CAT[k][0]), x: da(r.amt[k]) }) }) };
}
async function aiMenu() {
  if (!S.ai.on || S.menuBusy) return;
  const ym = S.ym, prof = S.profile;
  S.menuBusy = true; S.menuMsg = ''; render();
  try {
    const { menu, ...rest } = S.month, pr = PR(prof, ym), r = Engine.plan(prof, ym, rest, pr), v = await AI.menu(prof, ym, r, pr, S.month.custom);
    if (S.ym === ym && S.profile === prof) { const ok = Engine.checkMenu(prof, ym, v, r.foodRoom, pr, S.month.custom); edit(m => { m.menu = ok; }); S.menuMsg = t('aiMenuDone'); }
  } catch (e) { S.menuMsg = aiError(e); }
  S.menuBusy = false;
  if (['plan', 'meals', 'groceries', 'cosmetics'].includes(S.view)) render();
}
async function askAi(text) {
  const ym = S.ym;
  S.ask.busy = true; S.ask.msg = ''; render();
  try {
    const r0 = P(), v = await AI.ask(text, S.profile, ym, r0, PR(), S.month.custom, S.lang);
    if (S.ym !== ym) throw { code: 'moved' };
    const old = JSON.stringify(S.month), prof = S.profile, m = JSON.parse(old);
    m.menu = m.menu || r0.menu;
    let p2 = prof;
    const av = (Array.isArray(v.avoid) ? v.avoid : []).filter(x => Engine.AVOID[x] && !prof.avoid.includes(x));
    if (av.length) p2 = { ...prof, avoid: [...prof.avoid, ...av] };
    for (const d of Array.isArray(v.new_dishes) ? v.new_dishes.slice(0, 4) : []) {
      const id = 'x_' + String(d?.id || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24), ing = Engine.cleanIng(d?.ingredients);
      if (id.length > 2 && Object.keys(ing).length) m.custom = [...(m.custom || []).filter(x => x.id !== id), { id, when: d.meal === 'dinner' ? 'd' : 'l', name: { en: String(d.en || d.fr || id).slice(0, 60), fr: String(d.fr || d.en || id).slice(0, 60), ar: String(d.ar || d.en || id).slice(0, 60) }, ing }];
    }
    const set = {}; let floor = '';
    for (const [k, x] of Object.entries(v.set || {})) if (Engine.CATS.includes(k) && k !== 'save' && Number.isFinite(Number(x)) && Number(x) >= 0) set[k] = Math.round(Number(x));
    if (set.food != null && set.food < r0.foodMin) { set.food = r0.foodMin; floor = ' ' + t('foodFloor', { x: da(r0.foodMin) }); }
    m.set = { ...m.set, ...set };
    if (set.food != null || av.length) { delete m.menu; m.menu = Engine.plan(p2, ym, m, PR(p2, ym)).menu; }
    const map = Engine.dishMap(m.custom), bad = Engine.banned(p2), menu = JSON.parse(JSON.stringify(m.menu));
    for (const c of Array.isArray(v.meals) ? v.meals : []) {
      const i = Number(c?.day) - 1, k = c?.meal === 'dinner' ? 'd' : 'l', id = map[c?.dish] ? c.dish : 'x_' + String(c?.dish || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24);
      if (menu[k][i] && map[id] && Engine.allowed(map[id], bad)) menu[k][i] = id;
    }
    m.menu = menu;
    for (const [id, on] of Object.entries(v.care || {})) if (r0.care.some(c => c.id === id) && typeof on === 'boolean') m.care = { ...m.care, [id]: on };
    const r = Engine.plan(p2, ym, m, PR(p2, ym));
    if (r.short > r0.short) S.ask.msg = t('tooMuch', { x: da(r.short) });
    else {
      const changed = JSON.stringify({ ...m, menu: 0 }) !== JSON.stringify({ ...JSON.parse(old), menu: 0 }) || JSON.stringify(m.menu) !== JSON.stringify(r0.menu) || av.length;
      if (changed) { S.undo = JSON.stringify({ month: JSON.parse(old), avoid: prof.avoid }); S.profile = p2; S.month = m; Store.save('m-' + ym, m); if (av.length) saveProfile(); } else S.undo = null;
      const moved = Engine.CATS.filter(k => r.amt[k] !== r0.amt[k]).map(k => t('amtNow', { c: t(CAT[k][0]), x: da(r.amt[k]) }));
      S.ask.msg = [v.reply.slice(0, 500) + floor, ...moved].join(' '); S.ask.text = '';
    }
  } catch (e) { if (e?.code !== 'moved') S.ask.msg = aiError(e); S.undo = null; }
  S.ask.busy = false;
  if (S.view === 'plan') render();
}
async function checkPrices(g) {
  S.check = { group: g, busy: true, list: null, msg: '' }; render();
  try {
    const list = await AI.prices(PRICES.filter(p => p.group === g).map(p => p.id)), seen = new Set();
    const keep = list.filter(x => x.price !== Engine.priceOf(x.id, PR()) && !seen.has(x.id) && seen.add(x.id));
    S.check = { group: g, busy: false, list: keep, msg: keep.length ? '' : t('none') };
  } catch (e) { S.check = { group: g, busy: false, list: null, msg: aiError(e) }; }
  if (S.view === 'prices') render();
}

const ACT = {
  none() {}, goplan() { S.draft = null; go('plan'); }, reload() { boot(); },
  tastes() { go('answers'); S.step = 5; render(true); },
  start() { S.draft = S.draft || JSON.parse(JSON.stringify(BLANK)); go('answers'); },
  step(e) { if (S.draft.income + S.draft.other < 1) { S.step = 0; S.need = true; } else S.step = +e.v; render(true); },
  qnext() { if (S.draft.income + S.draft.other < 1) { S.need = true; return render(); } S.need = false; S.step++; render(true); },
  qback() { if (S.step === 0 || S.profile && S.step === STEPS.length) { if (S.profile) { S.draft = null; go('plan'); } return; } S.step--; render(true); },
  pick(e) { const c = S.draft[e.k]; S.draft[e.k] = MANY[e.k] ? c.includes(e.v) ? c.filter(x => x !== e.v) : [...c, e.v] : e.v; render(); },
  cnt(e) { S.draft[e.k] = Math.max(e.k === 'adults' ? 1 : 0, Math.min(12, S.draft[e.k] + +e.v)); render(); },
  async make() {
    const isNew = !S.profile;
    for (const [id, f] of PAY) if (S.draft.pay && id in S.draft.pay) {
      const v = S.draft.pay[id]; delete S.own[id];
      if (v && v !== Math.round(Engine.pricesFor({}, S.draft.foodq, S.draft.careq)[id] * f)) S.own[id] = v / f;
    }
    delete S.draft.pay; S.draft.asked = true;
    S.profile = S.draft; S.draft = null; S.step = 0; saveProfile();
    try { if (!S.ym) await openMonth(firstMonth()); } catch { S.view = 'error'; return render(); }
    // New answers mean new meals; what was spent and bought stays.
    if (!isNew) { delete S.month.set; delete S.month.care; }
    delete S.month.menu; edit(() => {});
    S.undo = null; S.ask.msg = ''; go('plan'); aiMenu();
  },
  async mon(e) { try { await openMonth(shift(S.ym, +e.v)); } catch { S.view = 'error'; } render(); },
  edit(e) { S.edit = e.k; render(); const i = document.getElementById('amt'); if (i) { i.focus(); i.select(); } },
  unset(e) { edit(m => { const s = { ...m.set }; delete s[e.k]; m.set = s; if (e.k === 'food') delete m.menu; }, e.k !== 'food'); render(); },
  paid(e) { const a = P().amt[e.k] - (spentOf()[e.k] || 0); edit(m => { m.log = [...(m.log || []), { id: Date.now().toString(36), cat: e.k, amt: a, at: new Date().toISOString() }]; }); render(); },
  unlog(e) { edit(m => { m.log = m.log.filter(x => x.id !== e.v); }); S.note = ''; render(); },
  quick(e) { const old = { month: JSON.parse(JSON.stringify(S.month)), avoid: S.profile.avoid }, r = setAmount(e.k, Math.max(0, P().amt[e.k] + +e.v)); S.undo = r.ok ? JSON.stringify(old) : null; S.ask.msg = r.msg; render(); },
  undo() { const u = JSON.parse(S.undo); S.undo = null; S.month = u.month; Store.save('m-' + S.ym, S.month); if (u.avoid.length !== S.profile.avoid.length) { S.profile = { ...S.profile, avoid: u.avoid }; saveProfile(); } S.ask.msg = ''; render(); },
  day(e) { S.day = +e.v; render(); if (innerWidth <= 820) app.querySelector('.panel').scrollIntoView({ block: 'center' }); },
  swap(e) {
    const r = P(), i = Math.min(S.day, r.menu.l.length) - 1, map = Engine.dishMap(S.month.custom), bad = Engine.banned(S.profile), near = new Set([...r.menu.l.slice(Math.max(0, i - 2), i + 3), ...r.menu.d.slice(Math.max(0, i - 2), i + 3)]), cur = r.menu[e.k][i], price = Engine.dishCost(map[cur], PR());
    const list = Object.values(map).filter(d => (d.when === e.k || d.when === 'b') && Engine.allowed(d, bad)).sort((a, b) => Engine.dishCost(a, PR()) - Engine.dishCost(b, PR())), at = list.findIndex(d => d.id === cur);
    // Next dish of about the same price that is not already on a nearby day.
    const seen = S.swapSeen?.key === S.ym + i + e.k ? S.swapSeen : S.swapSeen = { key: S.ym + i + e.k, ids: [cur] };
    let c = list.filter(d => !near.has(d.id) && !seen.ids.includes(d.id)).sort((a, b) => Math.abs(Engine.dishCost(a, PR()) - price) - Math.abs(Engine.dishCost(b, PR()) - price))[0];
    if (!c) { seen.ids = [cur]; c = list[(at + 1) % list.length]; }
    seen.ids.push(c.id);
    edit(m => { m.menu = JSON.parse(JSON.stringify(m.menu)); m.menu[e.k][i] = c.id; }); S.menuMsg = ''; render();
  },
  aimenu() { aiMenu(); },
  got(e) { edit(m => { m.got = { ...m.got }; if (e.v in m.got) delete m.got[e.v]; else m.got[e.v] = +e.c; }); render(); },
  care(e) { const on = P().care.find(c => c.id === e.v).on; edit(m => { const all = Object.fromEntries(P().care.map(c => [c.id, c.on])); m.care = { ...all, [e.v]: !on }; }); render(); },
  share(e) { const r = setAmount('care', Math.max(0, P().amt.care + +e.v)); if (!r.ok) S.note = r.msg; render(); },
  check(e) { checkPrices(e.v); },
  use(e) { if (S.own[e.v] === +e.c) delete S.own[e.v]; else S.own[e.v] = +e.c; saveProfile(); render(); }
};
app.addEventListener('click', ev => { const b = ev.target.closest('[data-a]'); if (b && !b.disabled) ACT[b.dataset.a](b.dataset); });
app.addEventListener('submit', ev => {
  ev.preventDefault();
  const f = ev.target.dataset;
  if (f.f === 'spend') {
    const a = digits(document.getElementById('amount').value); S.cat = document.getElementById('cat').value;
    if (!a) { S.note = t('needAmount'); return render(); }
    edit(m => { m.log = [...(m.log || []), { id: Date.now().toString(36), cat: S.cat, amt: a, at: new Date().toISOString() }]; });
    S.amount = ''; S.note = t('added', { x: da(a) }); render();
  } else if (f.f === 'amt') { const r = setAmount(f.k, digits(document.getElementById('amt').value)); S.edit = ''; S.ask.msg = r.msg; S.undo = null; render(); }
  else if (f.f === 'ask') { const x = document.getElementById('ask').value.trim(); if (x && !S.ask.busy) { S.ask.text = x; askAi(x); } }
});
app.addEventListener('input', ev => {
  const e = ev.target;
  if (e.dataset.q) { S.draft[e.dataset.q] = digits(e.value); document.getElementById('aside').innerHTML = aside(); }
  else if (e.dataset.pay) S.draft.pay = { ...S.draft.pay, [e.dataset.pay]: digits(e.value) };
  else if (e.id === 'amount') S.amount = e.value; else if (e.id === 'ask') S.ask.text = e.value;
});
app.addEventListener('change', ev => {
  const e = ev.target;
  if (e.id === 'lang') { S.lang = e.value; S.note = ''; S.ask.msg = ''; S.menuMsg = ''; try { localStorage.setItem('mizania:lang', S.lang); } catch {} if (S.profile) saveProfile(); render(); }
  else if (e.id === 'q-wilaya') {
    // Start the rent from the usual one there; the person can correct it.
    const usual = w => (RENTS[w] || RENTS.other)[Engine.people(S.draft) <= 2 ? 'f2' : 'f3'][0], was = S.draft.wilaya;
    if (!S.draft.rent || was && S.draft.rent === usual(was)) S.draft.rent = e.value ? usual(e.value) : 0;
    S.draft.wilaya = e.value; render();
  }
  else if (e.id === 'cat') S.cat = e.value;
  else if (e.dataset.p) { const id = e.dataset.p, v = digits(e.value); delete S.own[id]; if (v && v !== PR()[id]) S.own[id] = v; e.value = n0(PR()[id]); document.getElementById('s-' + id).innerHTML = srcText(Engine.byId[id]); saveProfile(); }
});
addEventListener('hashchange', () => { if (location.hash !== '#' + S.view) route(); });

// ---------- start
async function boot(kept) {
  let lang = ''; try { lang = localStorage.getItem('mizania:lang') || ''; } catch {}
  S.lang = lang || kept?.lang || ({ ar: 'ar', fr: 'fr' }[(navigator.language || '').slice(0, 2)] || 'en');
  S.view = 'loading'; render();
  try {
    S.where = await Store.open(ok => { if (ok !== S.saved) { S.saved = ok; if (!['answers', 'welcome', 'loading'].includes(S.view)) render(); } });
    const d = await Store.get('profile');
    if (d?.profile) {
      S.profile = { ...BLANK, ...d.profile }; S.own = d.own || {}; if (!lang && T.plan && d.lang) S.lang = d.lang;
      const cur = ymOf(now()), here = await Store.get('m-' + cur);
      await openMonth(kept?.ym || (here ? cur : firstMonth()));
    }
    if (kept?.draft) { S.draft = kept.draft; S.step = kept.step || 0; }
    if (kept?.amount) S.amount = kept.amount;
    if (kept?.ask) S.ask.text = kept.ask;
    S.view = 'ready'; route();
  } catch { S.view = 'error'; render(); }
}
AI.init().then(a => { S.ai = a; if (['plan', 'meals', 'prices'].includes(S.view)) render(); });
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ lang: S.lang, ym: S.ym, draft: S.draft, step: S.step, amount: S.amount, ask: S.ask.text }));
if (hot?.ready) hot.ready(boot); else boot(hot?.data);
}
