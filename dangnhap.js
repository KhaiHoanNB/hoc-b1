"use strict";
// Hỏi "Bạn là ai?" rồi mới mở bài học. Danh sách tên nằm trong nguoi-dung.json.
(async () => {
  const LAST = "b1-nguoi-hoc", $ = q => document.querySelector(q), main = $("#main");
  const plain = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "");
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } }, set = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch {} };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  let list;
  try { const r = await fetch("nguoi-dung.json", { cache: "no-cache" }); if (!r.ok) throw 0; list = await r.json(); }
  catch { main.textContent = "Chưa tải được danh sách người học. Kiểm tra mạng, hoặc xem lại file nguoi-dung.json có đúng dấu phẩy, dấu ngoặc kép không."; return; }
  try { const u = (await (await fetch("luu-tru.json", { cache: "no-cache" })).json()).url; if (/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u) || /^http:\/\/localhost/.test(u)) window.B1_SYNC = u; } catch {}
  const find = t => { const k = plain(t || ""); return k && list.find(n => plain(n) === k); };
  const start = name => {
    set(LAST, name); window.B1_USER = plain(name); window.B1_NAME = name; document.body.classList.remove("gate");
    const b = el("button", "who", name); b.type = "button"; b.title = "Đổi người học"; b.setAttribute("aria-label", `Đang học: ${name}. Đổi người học`);
    b.onclick = () => { if (confirm(`Đang học: ${name}. Đổi sang người khác? Tiến độ của ${name} vẫn được giữ.`)) { set(LAST, ""); location.hash = ""; location.reload(); } };
    $(".brand").after(b); navigator.storage?.persist?.().catch(() => {});
    const s = el("script"); s.src = "app.js"; document.body.append(s);
  };
  const saved = find(get(LAST)); if (saved) return start(saved);
  document.body.classList.add("gate");
  const hero = el("section", "hero"), box = el("div", "in"), sign = el("div", "sign"), f = el("form", "ask"), lab = el("label", "", "Gõ tên của bạn"), inp = el("input"), go = el("button", "go", "Vào học"), msg = el("p", "gmsg");
  sign.append(el("span", "", "30 ngày học B1"), el("h1", "", "Bạn là ai?"));
  Object.assign(inp, { type: "text", id: "ten", autocomplete: "off", spellcheck: false, required: true, maxLength: 40 }); lab.htmlFor = "ten"; msg.setAttribute("role", "alert");
  f.append(lab, inp, go, msg); box.append(sign, f); hero.append(box); main.replaceChildren(hero); inp.focus();
  inp.oninput = () => { msg.textContent = ""; };
  f.onsubmit = e => { e.preventDefault(); const n = find(inp.value); if (n) { main.replaceChildren(); start(n); } else { msg.textContent = "Tên này chưa có trong danh sách. Gõ lại, hoặc nhờ người quản lý trang thêm tên nhé."; inp.select(); } };
})();
