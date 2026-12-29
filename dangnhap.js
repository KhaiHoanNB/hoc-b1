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
  const start = name => {
    set(LAST, name); window.B1_USER = plain(name); window.B1_NAME = name; document.body.classList.remove("gate");
    const b = el("button", "who"), av = el("i", "ava", name.trim().split(/\s+/).pop()[0].toUpperCase()); av.setAttribute("aria-hidden", "true"); b.append(av, el("span", "", name)); b.type = "button"; b.title = "Đổi người học"; b.setAttribute("aria-label", `Đang học: ${name}. Đổi người học`);
    b.onclick = async () => { if (confirm(`Đang học: ${name}. Đổi sang người khác? Tiến độ của ${name} vẫn được giữ.`)) { b.lastChild.textContent = "Đang lưu…"; b.disabled = true; await window.B1_FLUSH?.().catch(() => {}); set(LAST, ""); location.hash = ""; location.reload(); } };
    $(".brand").after(b); navigator.storage?.persist?.().catch(() => {});
    const s = el("script"); s.src = "app.js" + V; document.body.append(s);
  };
  const saved = find(get(LAST)); if (saved) return start(saved);
  document.body.classList.add("gate");
  const hero = el("section", "hero"), box = el("div", "in"), sign = el("div", "sign"), f = el("form", "ask"), lab = el("label", "", "Gõ tên của bạn"), inp = el("input"), go = el("button", "go", "Vào học"), msg = el("p", "gmsg");
  sign.append(el("span", "", LOP + " · 30 trạm ôn kiến thức B1"), el("h1", "", "Bạn là ai?"));
  Object.assign(inp, { type: "text", id: "ten", autocomplete: "off", spellcheck: false, required: true, maxLength: 40 }); lab.htmlFor = "ten"; msg.setAttribute("role", "alert");
  f.append(lab, inp, go, msg); box.append(sign, f); hero.append(box); main.replaceChildren(hero); inp.focus();
  inp.oninput = () => { msg.textContent = ""; };
  f.onsubmit = e => { e.preventDefault(); const n = find(inp.value); if (n) { main.replaceChildren(); start(n); } else { msg.textContent = "Tên này chưa có trong danh sách. Gõ lại, hoặc gõ đủ cả họ tên nhé."; inp.select(); } };
})();
