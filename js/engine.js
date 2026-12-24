// The budget engine: plain arithmetic, no AI. Whatever the AI proposes passes through here,
// so a plan always adds up to the income or says how much is missing.
const Engine = (() => {
  const AVOID = { redmeat: ['beef', 'lamb'], fish: ['sardines', 'tuna'], dairy: ['milk', 'butter', 'cheese', 'yoghurt'], gluten: ['semolina', 'flour', 'pasta', 'frik', 'bread'], sugar: ['sugar', 'dates'], salt: ['olives', 'cheese', 'tuna'] };
  const FIXED = ['rent', 'bills', 'debt', 'move', 'health'];
  const CATS = ['rent', 'bills', 'debt', 'food', 'care', 'home', 'move', 'health', 'save'];
  const up100 = n => Math.ceil(n / 100 - 1e-9) * 100;
  const down100 = n => Math.floor(n / 100 + 1e-9) * 100;
  const PER = { kg: 1000, L: 1000, pc: 1, baguette: 1, lot: 1 };
  const byId = Object.fromEntries(PRICES.map(p => [p.id, p]));

  const priceOf = (id, own) => own && own[id] > 0 ? own[id] : byId[id].price;
  const people = p => p.adults + p.children + p.babies;
  const portions = p => p.adults + p.children * 0.7 + p.babies * 0.3;
  const daysIn = ym => { const [y, m] = ym.split('-').map(Number); return new Date(y, m, 0).getDate(); };
  const dow = (ym, d) => { const [y, m] = ym.split('-').map(Number); return new Date(y, m - 1, d).getDay(); };
  // Foods never bought, plus foods the person does not like: those only rule out dishes built around them.
  const banned = p => Object.assign(new Set(p.avoid.flatMap(a => AVOID[a] || [])), { dislike: new Set(p.dislikes || []) });
  const MAIN = { eggs: 0.7, tuna: 40, olives: 50, lentils: 50 };
  // The prices a person's quality choices lead to; prices they entered themselves always win.
  const TIER = { low: 'low', mid: 'price', top: 'top' };
  const pricesFor = (own, foodq, careq) => ({ ...Object.fromEntries(PRICES.map(x => [x.id, x[TIER[['care', 'home'].includes(x.group) ? careq : foodq] || 'price']])), ...own });
  // Steps the quality down only when the chosen one cannot fit the income.
  function fit(p, ym, own) {
    const T3 = ['low', 'mid', 'top'];
    let f = Math.max(0, T3.indexOf(p.foodq || 'mid')), c = Math.max(0, T3.indexOf(p.careq || 'mid'));
    const now = () => pricesFor(own, T3[f], T3[c]);
    // The best quality also has to leave room for more than the cheapest meals.
    const tight = () => { const r = plan(p, ym, {}, now()); return r.short || Math.max(f, c) === 2 && r.foodRoom < r.foodMin * 1.1; };
    while ((f || c) && tight()) { if (c >= f) c--; else f--; }
    return { own: now(), foodq: T3[f], careq: T3[c], lowered: T3[f] !== (p.foodq || 'mid') || T3[c] !== (p.careq || 'mid') };
  }
  // Dishes written by the AI: the most of each food one adult portion may hold. Basics that every
  // month already includes (spices, oil, sugar, coffee, garlic, bread) are left out, so they are never bought twice.
  const BASICS = ['spices', 'oil', 'sugar', 'coffee', 'garlic', 'bread'];
  const MOST = { eggs: 3, yoghurt: 2, milk: 300, butter: 30, cheese: 60, paste: 30, olives: 60, dates: 60, tuna: 100, beef: 200, lamb: 200, chicken: 300 };
  const cleanIng = ing => Object.fromEntries(Object.entries(ing || {}).filter(([i, q]) => ['stock', 'fresh'].includes(byId[i]?.group) && !BASICS.includes(i) && Number(q) > 0).map(([i, q]) => [i, Math.min(Number(q), MOST[i] || 300)]));
  const dishMap = custom => Object.fromEntries([...DISHES, ...(custom || []).map(d => ({ ...d, ing: cleanIng(d.ing) }))].map(d => [d.id, d]));
  const allowed = (dish, bad) => !Object.entries(dish.ing).some(([i, q]) => bad.has(i) || bad.dislike?.has(i) && q >= (MAIN[i] || 70));
  const dishCost = (dish, own) => Object.entries(dish.ing).reduce((a, [i, q]) => a + q / PER[byId[i].unit] * priceOf(i, own), 0);

  // Lunches eaten elsewhere: "most" leaves out two weekday lunches, "half" all five.
  const away = (p, wd) => p.eat === 'most' ? wd === 1 || wd === 3 : p.eat === 'half' ? wd <= 4 : false;

  const LIKE = { lkchicken: ['chicken'], lkmeat: ['beef', 'lamb'], lkfish: ['sardines', 'tuna'], lkeggs: ['eggs'], lkpulses: ['lentils', 'beans', 'splitpeas', 'chickpeas'], lkpasta: ['pasta', 'rice'], lksemolina: ['semolina', 'frik'] };
  const STYLE = { trad: 'whitebeans berkoukes rechta chakhchoukha dolma tajineolives chorbafrik harira chakchouka mhajeb peppersalad batatakbab splitpeasoup lentilstew chickpeastew chorbaveg kefta'.split(' '), quick: 'pastatomato pastatuna pastabeef omelette chakchouka tunasalad potatosalad sardines ricevegetables ricechicken lentilsoup carrotsoup gratin ricemilk'.split(' ') };
  const likes = (p, d) => (p.likes || []).some(k => k === 'lkveg' ? !['beef', 'lamb', 'chicken', 'sardines', 'tuna'].some(i => d.ing[i]) : (LIKE[k] || []).some(i => d.ing[i] >= (i === 'eggs' ? 0.7 : 30)));
  // How often a dish should come back: more for what the person likes and how they like to cook.
  const pull = (p, d) => 1 + (likes(p, d) ? 1.5 : 0) + (STYLE[p.style]?.includes(d.id) ? 0.7 : 0);

  // A month of meals at a richness between 0 (cheapest) and 1.
  function makeMenu(p, ym, level, own, custom) {
    const bad = banned(p), all = Object.values(dishMap(custom)).filter(d => allowed(d, bad)), cost = d => dishCost(d, own);
    const treat = new Set(), pool = kinds => {
      const l = all.filter(d => kinds.includes(d.when) && !d.id.startsWith('couscous')).sort((a, b) => cost(a) - cost(b));
      const size = Math.min(l.length, 9), from = Math.round((l.length - size) * level);
      const win = l.slice(from, from + size), top = win.length ? cost(win[win.length - 1]) * 1.3 : 0;
      // Room for liked dishes that cost only a little more than this month's range.
      if (!level) return win;
      const out = [...win, ...l.filter(d => !win.includes(d) && pull(p, d) > 1.6 && cost(d) <= top).slice(-5)], fav = l.find(d => likes(p, d));
      // A favourite that is dear for this budget still comes three times in the month.
      if (fav && !out.some(d => likes(p, d))) { treat.add(fav.id); out.push(fav); }
      return out;
    };
    const L = pool('lb'), D = pool('db'), n = daysIn(ym), l = [], d = [];
    const fri = all.filter(x => x.id.startsWith('couscous')).sort((a, b) => cost(a) - cost(b));
    // Take the dish used least so far, never one from the last few days.
    const used = {};
    const next = (list, today) => {
      const recent = new Set([...l.slice(-4), ...d.slice(-4), today]);
      const c = list.filter(x => !recent.has(x.id) && !(treat.has(x.id) && (used[x.id] || 0) >= 3)), from = c.length ? c : list;
      const best = from.reduce((a, x, i) => { const s = (used[x.id] || 0) * 100 / (level ? pull(p, x) : 1) + (i * 5 + l.length * 3) % from.length; return !a || s < a.s ? { s, x } : a; }, null);
      if (!best) return null;
      used[best.x.id] = (used[best.x.id] || 0) + 1;
      return best.x.id;
    };
    for (let i = 1; i <= n; i++) {
      const wd = dow(ym, i);
      const lunch = away(p, wd) ? null : wd === 5 && fri.length ? fri[Math.min(fri.length - 1, Math.round((fri.length - 1) * level))].id : next(L, '');
      const dinner = next(D, lunch);
      l.push(lunch); d.push(dinner);
    }
    return { l, d, level };
  }

  // Everything the menu needs, rounded up to what a shop sells.
  function groceries(p, ym, menu, own, custom) {
    const need = {}, add = (i, q) => { need[i] = (need[i] || 0) + q; }, bad = banned(p), map = dishMap(custom), n = daysIn(ym), a = portions(p), lv = menu.level || 0;
    for (const id of [...menu.l, ...menu.d]) if (id && map[id]) for (const [i, q] of Object.entries(map[id].ing)) if (!bad.dislike.has(i)) add(i, q * a);
    // Breakfast, bread, drinks and cooking basics.
    add('oil', 22 * a * n); add('garlic', 1 * a * n); add('coffee', 6 * p.adults * n); add('spices', Math.max(1, Math.round(a / 2)));
    if (bad.has('bread')) { add('rice', 50 * a * n); add('potatoes', 90 * a * n); } else add('bread', a * n);
    if (!bad.has('sugar')) add('sugar', 22 * a * n);
    if (!bad.has('milk')) { add('milk', 180 * a * n); add('butter', (2 + 5 * lv) * a * n); add('yoghurt', 0.5 * lv * a * n); }
    const fruit = (50 + 130 * lv) * a * n;
    add('oranges', fruit * (0.7 - 0.2 * lv)); add('apples', fruit * 0.15 * (1 + lv)); if (lv >= 0.3) add('bananas', fruit * 0.2);
    return PRICES.filter(x => need[x.id] > 0).map(x => {
      const steps = Math.max(1, Math.ceil(need[x.id] / PER[x.unit] / x.step - 0.05)), qty = +(steps * x.step).toFixed(2);
      return { id: x.id, group: x.group, qty, unit: x.unit, cost: Math.round(qty * priceOf(x.id, own)) };
    });
  }
  const sum = l => l.reduce((a, x) => a + x.cost, 0);

  // Personal care: core items, then usual ones, then extras from the questionnaire.
  function careList(p, own) {
    const n = people(p), big = p.adults + p.children, has = k => p.care.includes(k), out = [];
    const put = (id, qty, tier) => { if (qty > 0) out.push({ id, qty, tier, cost: qty * priceOf(id, own) }); };
    put('soap', Math.ceil(n * 0.8), 0); put('shampoo', Math.ceil(big / 3), 0); put('toothpaste', Math.ceil(big / 2), 0);
    if (has('period')) put('pads', 2, 0);
    if (p.babies) { put('nappies', 3 * p.babies, 0); put('wipes', 2 * p.babies, 0); }
    put('deodorant', Math.ceil(p.adults / 2), 1);
    if (has('shaving')) put('razors', 1, 1);
    if (has('skin')) put('facecream', 1, 1);
    if (p.babies) put('babyshampoo', 1, 1);
    const x = (id, on) => put(id, 1, on ? 2 : 3);
    x('conditioner', has('hair')); x('hairmask', has('hair')); x('lipstick', has('makeup')); x('mascara', has('makeup')); x('foundation', has('makeup')); x('shavingfoam', has('shaving')); x('perfume', has('perfume')); x('sunscreen', has('skin'));
    return out;
  }
  function homeList(p, own) {
    const n = people(p);
    return [['powder', Math.ceil(n / 2) + p.babies], ['dishsoap', Math.ceil(n / 4)], ['bleach', 2], ['toiletpaper', Math.ceil(n / 1.3 / 4 + 1) * 4], ['binbags', 1]].map(([id, qty]) => ({ id, qty, unit: byId[id].unit, cost: Math.round(qty * priceOf(id, own)) }));
  }

  const SAVE = { save: 0.25, debt: 0.4, ramadan: 0.35, early: 0.2 }, CARE = { basic: 0.04, some: 0.1, lot: 0.18 };

  // profile + the month's own changes -> amounts, lists and any shortfall.
  function plan(p, ym, month = {}, own = {}) {
    const set = month.set || {}, custom = month.custom || [], income = p.income + p.other;
    const amt = { rent: p.home === 'rented' ? p.rent : 0, bills: p.energy + p.net, debt: p.loan, move: p.fuel, health: p.health };
    for (const k of FIXED) if (set[k] != null) amt[k] = set[k];
    const out = p.eat === 'every' ? 0 : p.eatout || 0;
    const costAt = lv => { const menu = makeMenu(p, ym, lv, own, custom); return { menu, cost: sum(groceries(p, ym, menu, own, custom)) + out }; };
    const levels = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].map(costAt);
    const cheapest = levels.reduce((a, x) => x.cost < a.cost ? x : a);
    const care = careList(p, own), home = homeList(p, own);
    const foodMin = up100(cheapest.cost), careMin = up100(sum(care.filter(x => x.tier === 0))), homeMin = up100(sum(home) * 0.6);
    const careWant = up100(sum(care.filter(x => x.tier <= (p.level === 'basic' ? 1 : 2))));
    const homeWant = up100(sum(home));
    const free = income - FIXED.reduce((a, k) => a + amt[k], 0) - foodMin - careMin - homeMin;
    const x = Math.max(0, free);
    amt.care = set.care != null ? set.care : Math.max(careMin, Math.min(careWant, down100(careMin + x * CARE[p.level])));
    amt.home = set.home != null ? set.home : Math.max(homeMin, Math.min(homeWant, down100(homeMin + x * 0.08)));
    // Food takes what is left after the savings aim, up to the richest menu.
    const rest = income - FIXED.reduce((a, k) => a + amt[k], 0) - amt.care - amt.home;
    const room = set.food != null ? set.food : foodMin + Math.max(0, rest - foodMin) * (1 - SAVE[p.goal]);
    let menu = month.menu;
    if (!menu || menu.l.length !== daysIn(ym)) menu = levels.filter(v => up100(v.cost) <= room).reduce((a, v) => !a || v.cost > a.cost ? v : a, null)?.menu || cheapest.menu;
    const items = groceries(p, ym, menu, own, custom), foodCost = sum(items) + out;
    amt.food = up100(foodCost);
    const planned = CATS.reduce((a, k) => a + (k === 'save' ? 0 : amt[k]), 0);
    amt.save = Math.max(0, income - planned);
    // Personal care items picked by default: in order, while they fit.
    let used = 0;
    const picked = {};
    for (const c of care) { const auto = c.tier === 0 || c.tier <= 2 && used + c.cost <= amt.care, on = month.care && c.id in month.care ? month.care[c.id] : auto; picked[c.id] = on; if (on) used += c.cost; }
    return { income, amt, short: Math.max(0, planned - income), menu, items, eatout: out, foodMin, foodRoom: Math.round(room), care: care.map(c => ({ ...c, on: picked[c.id] })), careUsed: used, home, cats: CATS.filter(k => amt[k] > 0 || ['food', 'care', 'home', 'save'].includes(k)) };
  }

  // Checks a menu from the AI: known dishes, nothing avoided, a full month, and within the food money.
  function checkMenu(p, ym, menu, room, own, custom) {
    const bad = banned(p), map = dishMap(custom), n = daysIn(ym), base = makeMenu(p, ym, menu.level || 0, own, custom);
    const ok = (id, kinds) => map[id] && kinds.includes(map[id].when) && allowed(map[id], bad);
    const m = { level: base.level, l: [], d: [] };
    for (let i = 0; i < n; i++) { m.l.push(base.l[i] === null ? null : ok(menu.l?.[i], 'lb') ? menu.l[i] : base.l[i]); m.d.push(ok(menu.d?.[i], 'db') ? menu.d[i] : base.d[i]); }
    const cheap = kinds => Object.values(map).filter(d => kinds.includes(d.when) && allowed(d, bad)).sort((a, b) => dishCost(a, own) - dishCost(b, own)).slice(0, 5).map(d => d.id);
    const cl = cheap('lb'), cd = cheap('db'), out = p.eat === 'every' ? 0 : p.eatout || 0;
    let k = 0;
    while (sum(groceries(p, ym, m, own, custom)) + out > room && k < n * 2) {
      if (m.level > 0) { m.level = Math.max(0, +(m.level - 0.2).toFixed(1)); continue; }
      let top = null;
      for (const s of ['l', 'd']) m[s].forEach((id, i) => { if (id && !(s === 'l' ? cl : cd).includes(id)) { const c = dishCost(map[id], own); if (!top || c > top.c) top = { c, s, i }; } });
      if (!top) break;
      m[top.s][top.i] = (top.s === 'l' ? cl : cd)[k++ % 5];
    }
    return m;
  }

  return { fit, pricesFor, likes, AVOID, CATS, FIXED, byId, plan, checkMenu, makeMenu, groceries, dishMap, cleanIng, BASICS, dishCost, allowed, banned, priceOf, daysIn, dow, people, portions, up100, PER };
})();
