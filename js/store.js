// Where a person's plan is kept: privately in their account when signed in, else in this browser.
// To move the site to its own server, replace open/get/save here and nothing else.
const Store = (() => {
  let db = null, uid = '', onState = () => {};
  const KEY = 'mizania:', pending = new Map();
  let busy = false;
  const late = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms))]);
  const ref = name => db.doc('data/users/' + uid + '/' + name);
  async function open(cb) {
    onState = cb || onState;
    if (!window.claude?.use) return 'local';
    const [d, u] = await late(Promise.all([window.claude.use('db'), window.claude.use('user')]), 20000);
    if (!d || !u) return 'local';
    uid = await late(u.id(), 10000);
    if (!uid) return 'local';
    db = d;
    return 'account';
  }
  async function get(name) {
    if (pending.has(name)) return JSON.parse(pending.get(name));
    if (!db) { try { return JSON.parse(localStorage.getItem(KEY + name)); } catch { return null; } }
    const s = await late(ref(name).get(), 10000);
    if (s.exists) return JSON.parse(JSON.stringify(s.data()));
    // "Nothing found" from a cache is not proof that nothing is stored.
    if (s.metadata?.fromCache) throw new Error('offline');
    return null;
  }
  function save(name, data) {
    pending.set(name, JSON.stringify(data));
    if (!busy) flush();
  }
  async function flush() {
    busy = true;
    let wait = 2000;
    while (pending.size) {
      const [name, json] = pending.entries().next().value;
      try {
        if (db) await late(ref(name).set(JSON.parse(json)), 15000); else localStorage.setItem(KEY + name, json);
        if (pending.get(name) === json) pending.delete(name);
        wait = 2000; onState(true);
      } catch {
        onState(false);
        if (!db) break;
        await new Promise(r => setTimeout(r, wait)); wait = Math.min(60000, wait * 2);
      }
    }
    busy = false;
  }
  return { open, get, save };
})();
