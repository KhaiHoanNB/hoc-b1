"use strict";
// Chọn chỗ trên đoàn tàu (ghe.js) rồi mới mở bài học. Danh sách tên nằm trong nguoi-dung.json.
(async () => {
  const V = (document.currentScript?.src.match(/\?v=\w+/) || [""])[0];
  const LAST = "b1-nguoi-hoc", $ = q => document.querySelector(q), main = $("#main");
  const plain = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "");
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } }, set = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch {} };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const LOP = window.B1_LOP = "K49";            // tên lớp, hiện trên thanh đầu trang, màn hình hỏi tên và thân tàu
  document.title = `${LOP} · ${document.title}`; { const l = el("span", "lop", LOP); l.setAttribute("aria-label", "Lớp " + LOP); $(".brand").append(" ", l); }
  // Tab để mở lâu: khi quay lại, nếu trang đã có bản mới thì tự tải lại (bài đang dở đã được lưu)
  let hoi = 0;
  document.addEventListener("visibilitychange", async () => {
    if (document.hidden || !V || Date.now() - hoi < 60000) return; hoi = Date.now();
    try {
      const v = ((await (await fetch(location.pathname, { cache: "no-cache" })).text()).match(/dangnhap\.js(\?v=\w+)/) || [])[1];
      if (!v || v === V || sessionStorage.getItem("b1-ban") === v || document.hidden || document.querySelector("iframe") || /^(TEXTAREA|INPUT)$/.test(document.activeElement?.tagName)) return;
      sessionStorage.setItem("b1-ban", v); await window.B1_FLUSH?.(); location.reload();
    } catch {}
  });
  let list;
  try { const r = await fetch("nguoi-dung.json", { cache: "no-cache" }); if (!r.ok) throw 0; list = await r.json(); }
  catch { main.textContent = "Chưa tải được danh sách người học. Kiểm tra mạng, hoặc xem lại file nguoi-dung.json có đúng dấu phẩy, dấu ngoặc kép không."; return; }
  try { const u = (await (await fetch("luu-tru.json", { cache: "no-cache" })).json()).url; if (/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u) || /^http:\/\/localhost/.test(u)) window.B1_SYNC = u; } catch {}
  const goi = n => /^cô /i.test(n) ? n.replace(/^Cô/, "cô") : n.trim().split(/\s+/).pop();   // "Chào cô Thương", "Chào Nguyệt"
  const start = name => {
    set(LAST, name); window.B1_USER = plain(name); window.B1_NAME = name; window.B1_GOI = goi(name); document.body.classList.remove("gate");
    const b = el("button", "who"), av = el("i", "ava", name.trim().split(/\s+/).pop()[0].toUpperCase()); av.setAttribute("aria-hidden", "true"); b.append(av, el("span", "", goi(name).replace(/^cô/, "Cô"))); b.type = "button"; b.title = "Đổi người học"; b.setAttribute("aria-label", `Đang học: ${name}. Đổi người học`);
    b.onclick = async () => { if (confirm(`Đang học: ${name}. Đổi sang người khác? Tiến độ của ${name} vẫn được giữ.`)) { b.lastChild.textContent = "Đang lưu…"; b.disabled = true; await window.B1_FLUSH?.().catch(() => {}); set(LAST, ""); location.hash = ""; location.reload(); } };
    $(".brand").after(b); navigator.storage?.persist?.().catch(() => {});
    const s = el("script"); s.src = "app.js" + V; document.body.append(s);
  };
  const saved = list.find(n => n === get(LAST)); if (saved && !/[?&]ghe\b/.test(location.search)) return start(saved);   // ?ghe: luôn mở đoàn tàu
  document.body.classList.add("gate");
  let ga = {}; const gaP = fetch("ga.json" + V).then(r => r.json()).then(o => { ga = o; }).catch(() => {});   // hình phố, tên Kapitel: git.py lấy từ app.js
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
  const s = el("script"); s.src = "ghe.js" + V; s.onload = () => window.B1_GHE({ list, LOP, V, el, xem, goi, start, gaP, canh: () => ga.canh });
  s.onerror = () => { const b = el("button", "pri", "Thử lại"); b.type = "button"; b.onclick = () => location.reload(); main.replaceChildren(el("p", "", "Chưa tải được đoàn tàu. Kiểm tra mạng rồi thử lại."), b); };
  document.body.append(s);
})();
