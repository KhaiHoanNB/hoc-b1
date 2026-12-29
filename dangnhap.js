"use strict";
// Hỏi "Bạn là ai?" rồi mới mở bài học. Danh sách tên nằm trong nguoi-dung.json.
(async () => {
  const V = (document.currentScript?.src.match(/\?v=\w+/) || [""])[0];
  const LAST = "b1-nguoi-hoc", $ = q => document.querySelector(q), main = $("#main");
  const plain = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "");
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } }, set = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch {} };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const LOP = window.B1_LOP = "K49";            // tên lớp, hiện trên thanh đầu trang, màn hình hỏi tên và thân tàu
  document.title = `${LOP} · ${document.title}`; { const l = el("span", "lop", LOP); l.setAttribute("aria-label", "Lớp " + LOP); $(".brand").append(" ", l); }
  let list;
  try { const r = await fetch("nguoi-dung.json", { cache: "no-cache" }); if (!r.ok) throw 0; list = await r.json(); }
  catch { main.textContent = "Chưa tải được danh sách người học. Kiểm tra mạng, hoặc xem lại file nguoi-dung.json có đúng dấu phẩy, dấu ngoặc kép không."; return; }
  try { const u = (await (await fetch("luu-tru.json", { cache: "no-cache" })).json()).url; if (/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u) || /^http:\/\/localhost/.test(u)) window.B1_SYNC = u; } catch {}
  // Khớp cả tên; hoặc phần cuối của tên (ví dụ "Ái Vy") nếu chỉ một người có. Chữ gõ lặp như "Phươngg" không tính.
  const one = t => plain(t).replace(/(.)\1+/g, "$1"), ends = (n, k) => n.trim().split(/\s+/).some((_, i, w) => i > 0 && one(w.slice(i).join(" ")) === k);
  const find = t => { const k = one(t || ""); if (!k) return; const x = list.find(n => one(n) === k); if (x) return x; const m = list.filter(n => ends(n, k)); return m.length === 1 ? m[0] : undefined; };
  const goi = n => /^cô /i.test(n) ? n.replace(/^Cô/, "cô") : n.trim().split(/\s+/).pop();   // "Chào cô Thương", "Chào Nguyệt"
  const start = name => {
    set(LAST, name); window.B1_USER = plain(name); window.B1_NAME = name; window.B1_GOI = goi(name); document.body.classList.remove("gate");
    const b = el("button", "who"), av = el("i", "ava", name.trim().split(/\s+/).pop()[0].toUpperCase()); av.setAttribute("aria-hidden", "true"); b.append(av, el("span", "", goi(name).replace(/^cô/, "Cô"))); b.type = "button"; b.title = "Đổi người học"; b.setAttribute("aria-label", `Đang học: ${name}. Đổi người học`);
    b.onclick = async () => { if (confirm(`Đang học: ${name}. Đổi sang người khác? Tiến độ của ${name} vẫn được giữ.`)) { b.lastChild.textContent = "Đang lưu…"; b.disabled = true; await window.B1_FLUSH?.().catch(() => {}); set(LAST, ""); location.hash = ""; location.reload(); } };
    $(".brand").after(b); navigator.storage?.persist?.().catch(() => {});
    const s = el("script"); s.src = "app.js" + V; document.body.append(s);
  };
  const GHE = /[?&]ghe\b/.test(location.search), VE = /[?&]ve\b/.test(location.search);   // ?ghe: luôn mở đoàn tàu; ?ve: dùng quầy soát vé cũ
  const saved = find(get(LAST)); if (saved && !GHE) return start(saved);
  // ===== Quầy soát vé =====
  document.body.classList.add("gate");
  let ga = {}; const gaP = fetch("ga.json" + V).then(r => r.json()).then(o => { ga = o; }).catch(() => {});   // hình tàu, hình phố, tên Kapitel: git.py lấy từ app.js
  const hero = el("section", "hero"), box = el("div", "in"), h1 = el("h1", "gh", "Bạn là ai?"), f = el("form", "tix gtix"), left = el("div", "tixa"), right = el("div", "tixb"), num = el("b", "", "?"), act = el("div", "gact"), rail = el("div", "rail"), run = el("div", "run");
  h1.tabIndex = -1; rail.setAttribute("aria-hidden", "true"); rail.append(run); right.append(el("span", "", "Trạm"), num, el("i", "hole"));
  const top = () => { const s = el("small", "", "Fahrkarte · " + LOP); s.lang = "de"; return s; };
  box.append(el("p", "tag", "30 trạm ôn kiến thức B1"), h1, f, act); f.append(left, right); hero.append(box, rail);
  gaP.then(() => { if (!ga.tau) return; run.insertAdjacentHTML("beforeend", ga.tau); rail.insertAdjacentHTML("afterbegin", ga.canh); run.firstChild.classList.add("off"); });
  const HINT = "Gõ một hai chữ đầu của tên, rồi bấm vào tên bạn.";
  // Khớp từ đầu bất kỳ chữ nào trong tên, không cần dấu.
  const match = t => { const k = one(t); return k ? list.filter(n => n.trim().split(/\s+/).some((_, i, w) => one(w.slice(i).join(" ")).startsWith(k))).sort((a, b) => (one(b) === k) - (one(a) === k)) : []; };
  // Trạm đang học, tính như app.js: trạm đầu tiên còn việc chính chưa xong
  const core = p => [p.d > 1 && "r", [1, 7, 29].includes(p.d) && "i", p.r && p.d >= 28 && "m", ...(p.k > 0 ? ["w", "p", "s", "v"] : []), p.h.length && "l", p.x && "x", p.t.length && "a", p.e && p.d !== 28 && "e", p.d !== 28 && "q"].filter(Boolean);
  const station = (plan, ...S) => {
    S = S.filter(Boolean); const cut = Math.max(0, ...S.map(s => s.s?.xoa?.[0] || 0)), t = {};
    for (const s of S) for (const [k, v] of Object.entries(s.t || {})) if (Math.abs(v) >= cut && Math.abs(v) > Math.abs(t[k] || 0)) t[k] = v;
    return plan.find(p => core(p).some(k => !(t[p.d + "_" + k] > 0))) || { d: 30, xong: true };
  };
  // Đọc tiến độ của một người (máy này trước, rồi Google Sheet), báo số trạm và tên trạm. Trả về hàm dừng.
  const xem = (name, cb) => {
    let on = true, plan, mine;
    if (!document.querySelector("link[data-app]")) { const l = el("link"); l.rel = "preload"; l.as = "script"; l.href = "app.js" + V; l.dataset.app = 1; document.head.append(l); }
    const put = (...S) => { if (!on) return; const p = station(plan, ...S), first = p.d === 1 && !S.some(s => Object.keys(s?.t || {}).length); cb(p.d, p.xong ? "Đã đi hết 30 trạm" : first ? "Chuyến đầu tiên của bạn" : `Đang học: ${p.r || ga.kap?.[p.k] || "trạm " + p.d}`); };
    const fail = () => on && cb("B1", "Sẵn sàng lên tàu");
    (async () => {
      try { mine = JSON.parse(get("b1-30-ngay-" + plain(name))); } catch {}
      try { plan = await (await fetch("plan.json" + V)).json(); await gaP; if (mine) put(mine); } catch { return fail(); }
      if (!window.B1_SYNC) return put(mine);
      try { const r = await (await fetch(window.B1_SYNC + "?ten=" + plain(name), { signal: AbortSignal.timeout?.(12000) })).json(); if (!r.ok) throw 0; if (on) window.B1_DU = r.du; put(mine, r.du); }
      catch { if (!mine) fail(); }
    })();
    return () => { on = false; };
  };
  const ask = () => {
    if (!hero.isConnected) main.replaceChildren(hero);
    h1.textContent = "Bạn là ai?"; num.textContent = "?"; act.replaceChildren(); f.className = "tix gtix"; run.firstChild?.classList.add("off");
    const lab = el("label", "", "Hành khách"), inp = el("input"), who = el("div", "gwho"), msg = el("p", "gmsg", HINT);
    Object.assign(inp, { type: "text", id: "ten", autocomplete: "off", spellcheck: false, maxLength: 40, enterKeyHint: "go" }); lab.htmlFor = "ten"; msg.setAttribute("role", "status");
    const see = () => {
      const m = match(inp.value).slice(0, 6);
      who.replaceChildren(...m.map(n => { const b = el("button", "", n); b.type = "button"; b.onclick = () => show(n); return b; }));
      msg.textContent = m.length ? m.length > 1 ? "Bấm vào tên bạn." : "Đúng bạn thì bấm vào tên nhé." : inp.value.trim() ? "Chưa thấy tên này. Thử gõ mỗi tên, không cần họ, không cần dấu." : HINT;
      return m;
    };
    inp.oninput = see; f.onsubmit = e => { e.preventDefault(); const m = see(), n = find(inp.value) || (m.length === 1 && m[0]); if (n) show(n); else inp.focus(); };
    left.replaceChildren(top(), lab, inp, who, msg); inp.focus();
  };
  const show = name => {
    f.onsubmit = e => e.preventDefault(); h1.textContent = `Chào ${goi(name)}!`; f.className = "tix gtix duoc"; num.textContent = "…";
    const nm = el("b", "", name), at = el("p", "gat", "Đang xem đã học tới trạm nào…"), go = el("button", "go", "Lên tàu"), no = el("button", "ghost", "Không phải tôi");
    nm.id = "gten"; at.setAttribute("role", "status"); go.type = no.type = "button"; left.replaceChildren(top(), el("span", "glab", "Hành khách"), nm, at); act.replaceChildren(go, no); go.focus();
    run.firstChild?.classList.remove("off");
    const stop = xem(name, (n, t) => { num.textContent = n; at.textContent = t; });
    no.onclick = () => { stop(); window.B1_DU = null; ask(); };
    go.onclick = () => {
      stop(); go.disabled = no.disabled = true; f.classList.add("bam"); run.firstChild?.classList.add("di");
      setTimeout(() => { main.replaceChildren(); start(name); }, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 1250);
    };
  };
  if (!VE) { const s = el("script"); s.src = "ghe.js" + V; s.onload = () => window.B1_GHE({ list, LOP, V, el, xem, goi, start, gaP, canh: () => ga.canh }); s.onerror = ask; document.body.append(s); return; }
  ask();
})();
