"use strict";
// Màn hình vào học: chọn chỗ trên đoàn tàu
window.B1_GHE = ({ list, LOP, V, el, xem, goi, start, gaP, canh }) => {
  const main = document.querySelector("#main"), calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  { const l = el("link"); l.rel = "stylesheet"; l.href = "ghe.css" + V; let ve = false; l.onload = l.onerror = () => { if (ve) return; ve = true; main.replaceChildren(page); build(); }; setTimeout(l.onload, 4000); document.head.append(l); }
  /* ---- Hành khách: đầu thú tròn, ô 64x64. Mắt nhắm khi ngồi chờ, mở khi được chọn ---- */
  const c = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, e = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`, two = (fn, x, ...r) => fn(x, ...r) + fn(64 - x, ...r);
  const tri = (f, k = 0) => `<path d="M${13 - k} 30L${14 - k} ${8 - k}L31 19Z" fill="${f}"/><path d="M${51 + k} 30L${50 + k} ${8 - k}L33 19Z" fill="${f}"/>`;
  const eyes = (y = 36, d = 8, col = "#1c2423") => `<g class="zz" fill="none" stroke="${col}" stroke-width="2.2" stroke-linecap="round"><path d="M${32 - d - 3.500} ${y}q3.500 3.500 7 0M${32 + d - 3.500} ${y}q3.500 3.500 7 0"/></g><g class="oo">${two(c, 32 - d, y, 3.1, col)}${c(33.200 - d, y - 1.200, 1.100, "#fff")}${c(33.200 + d, y - 1.200, 1.100, "#fff")}</g>`;
  const nose = (f = "#3a2a26", y = 42) => e(32, y, 3.200, 2.300, f), smile = (y = 45, s = "#3a2a26") => `<path d="M28 ${y}q2 3 4 0q2 3 4 0" fill="none" stroke="${s}" stroke-width="1.800" stroke-linecap="round"/>`, blush = two(e, 17, 43, 3.500, 2.200, "#ff8f7e66");
  const Z = [
    ["#0c6769", () => c(32, 35, 27, "#c9702b") + c(32, 37, 19.500, "#f7c65c") + two(c, 15, 21, 5, "#f7c65c") + eyes(36, 7) + e(32, 44, 8, 5.500, "#fff1cf") + nose("#7a3b1c") + smile()],
    ["#a93a5d", () => two(e, 24, 14, 5.500, 14, "#f3eeea") + two(e, 24, 15, 2.600, 10, "#f6b3b8") + c(32, 38, 19, "#f3eeea") + eyes() + nose("#d9747f") + smile() + blush],
    ["#2f5fae", () => tri("#6d7785") + `<path d="M16 24L17 13L25 19Z M48 24L47 13L39 19Z" fill="#f2b6ad"/>` + c(32, 37, 20, "#6d7785") + eyes(36, 8, "#141b1e") + e(32, 45, 8, 5, "#e9edf0") + nose("#d9747f") + smile() + `<path d="M8 40l8 1M8 46l8-1M56 40l-8 1M56 46l-8-1" stroke="#e9edf0" stroke-width="1.300"/>`],
    ["#b4472d", () => two(c, 16, 20, 7.500, "#8f5f3c") + two(c, 16, 20, 3.800, "#d9a97c") + c(32, 37, 20.500, "#8f5f3c") + eyes() + e(32, 44.500, 8.500, 6, "#e8c9a3") + nose() + smile()],
    ["#1b7341", () => tri("#e8732c", 1) + `<path d="M15 22L16 12L23 18Z M49 22L48 12L41 18Z" fill="#40241a"/>` + c(32, 37, 20, "#e8732c") + `<path d="M12.500 41Q22 37 32 46Q42 37 51.500 41Q46 57 32 57Q18 57 12.500 41Z" fill="#fff4e8"/>` + eyes(36) + nose("#2a1a16", 45)],
    ["#d08a00", () => two(c, 16, 20, 7.500, "#1f2627") + c(32, 37, 20.500, "#fbfaf7") + `<ellipse cx="23" cy="37" rx="6" ry="7.500" fill="#1f2627" transform="rotate(25 23 37)"/><ellipse cx="41" cy="37" rx="6" ry="7.500" fill="#1f2627" transform="rotate(-25 41 37)"/>` + eyes(37, 8, "#fff").replace(/r="3.1" fill="#fff"/g, 'r="3.1" fill="#fff" stroke="#1f2627"') + nose("#1f2627", 44) + smile(47)],
    ["#6b4aa0", () => two(c, 12, 27, 10, "#93a0a8") + two(c, 12, 27, 5.500, "#e6cdd0") + c(32, 37, 19.500, "#a9b5bc") + eyes(34, 9) + e(32, 41, 4.500, 6.500, "#2c3437") + smile(49, "#2c3437")],
    ["#0b5c8a", () => `<path d="M12 28L13 11L28 20Z M52 28L51 11L36 20Z" fill="#79573b"/>` + c(32, 37, 20.500, "#8f6b4a") + two(c, 23, 35, 8.500, "#f6e7cb") + eyes(35, 9) + `<path d="M28.500 40h7L32 47Z" fill="#f0a01e"/>`],
    ["#c0502f", () => c(32, 37, 19.500, "#f1dcb9") + two(e, 13, 35, 6, 13, "#a86a3a") + c(40, 33, 7.500, "#d9a86c") + eyes() + nose("#2a1a16", 42) + smile() + `<path d="M30 49.500q2 5 4 0Z" fill="#e8717a"/>`],
    ["#36805f", () => two(e, 10, 36, 6.500, 4, "#4b4643") + [[18, 24], [27, 18], [38, 18], [47, 24], [14, 34], [50, 34], [32, 24]].map(([x, y]) => c(x, y, 8.500, "#fbf7ef")).join("") + e(32, 39, 14.500, 16, "#4b4643") + eyes(37, 6.500, "#fff").replace(/r="1.1" fill="#fff"/g, 'r="1.1" fill="#4b4643"') + nose("#f0b9ae", 45) + c(32, 22, 7, "#fbf7ef")],
    ["#8a3f8f", () => `<path d="M30 18q-5-9 2-11q-1 5 4 5q-1 5-4 7Z" fill="#f2a900"/>` + c(32, 37, 20.500, "#ffd94a") + eyes(35, 9) + `<path d="M26 41.500L32 38l6 3.500L32 47Z" fill="#ee7d1a"/>` + blush],
    ["#b8862b", () => two(c, 20, 20, 8.500, "#5aa64b") + e(32, 38, 22, 18, "#5aa64b") + two(c, 20, 20, 5.800, "#fff") + `<g class="zz">${two(c, 20, 20, 6, "#4a8f3d")}<path d="M15 21q5 3.500 10 0M39 21q5 3.500 10 0" fill="none" stroke="#1c2423" stroke-width="2.200" stroke-linecap="round"/></g><g class="oo">${two(c, 20, 20, 3.200, "#1c2423")}</g><path d="M20 42q12 9 24 0" fill="none" stroke="#1f4d18" stroke-width="2.200" stroke-linecap="round"/>` + blush],
    ["#4f6d8f", () => two(c, 13, 20, 11, "#9b8b83") + two(c, 13, 20, 6.500, "#f3bdb8") + c(32, 39, 18.500, "#b3a49b") + eyes(37) + nose("#e07a84", 44) + smile(47)]
  ];
  const DRIVER = ["#1c3558", () => c(32, 37, 20.500, "#23303a") + `<path d="M32 30Q24 24 18 32Q14 44 32 54Q50 44 46 32Q40 24 32 30Z" fill="#fff"/>` + eyes(37, 7) + `<path d="M27 42L32 39.500l5 2.500L32 47Z" fill="#f59a1b"/><path d="M13 23Q14 9 32 9T51 23Z" fill="#1c3558"/><path d="M12 22h40q3 5-2 5Q32 21 14 27q-5 0-2-5Z" fill="#101f35"/><circle cx="32" cy="15.500" r="3.200" fill="#ffd02e"/>`];
  const pet = ([shirt, fn]) => `<svg viewBox="0 0 64 72" class="pet" aria-hidden="true" focusable="false"><path d="M10 72Q10 54 32 54T54 72Z" fill="${shirt}"/><path d="M25 55q7 6 14 0" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.400"/><g class="hd">${fn()}</g></svg>`;

  /* ---- Đoàn tàu hai tầng nhìn từ bên hông. n: số cửa sổ mỗi toa, đầu tàu trước ---- */
  // Trên tàu chỉ ghi tên gọi; trùng tên thì ghi đủ họ tên. Những người trong CAP ngồi liền nhau ở tầng dưới toa 1, người cuối sát buồng lái.
  const key = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, ""), CAP = ["hoan", "buithiminhnguyet", "hongnhung"];
  const PET = ["hoan", "buithiminhnguyet", "camly", "ducthang", "hong", "hongnhung", "minhvu", "nguyenhoangminh", "phuonggthao", "thanhtinh", "nguyenngocaivy", "", "phamthuong"];
  const lai = list.find(n => /^cô /i.test(n)), ppl = list.filter(n => n !== lai), all = [], last = n => n.trim().split(/\s+/).pop();
  const ten = n => n === lai ? n : ppl.filter(x => last(x) === last(n)).length > 1 ? n : last(n), thu = n => { const i = PET.indexOf(key(n)); return Z[i >= 0 ? i : 11]; };
  const xep = n => { const doi = CAP.map(k => ppl.find(p => key(p) === k)).filter(Boolean), con = ppl.filter(p => !doi.includes(p)); con.splice(Math.min(con.length, n - doi.length), 0, ...doi); return con; };
  const page = el("section", "ga2"), head = el("div", "g2h"), h1 = el("h1", "", "Tìm chỗ của bạn"), way = el("div", "way"), sheet = el("div", "sheet"), hide = x => (x.setAttribute("aria-hidden", "true"), x), draw = (cls, html) => { const d = hide(el("div", cls)); d.innerHTML = html; return d; };
  h1.tabIndex = -1; head.append(el("p", "tag", `Tàu ${LOP} · 30 trạm ôn kiến thức B1`), h1); sheet.hidden = true; page.append(head, way, sheet);
  const wheel = x => `<g transform="translate(${x} 27)"><circle r="17" fill="#1b2423"/><circle r="13.500" fill="#8b9a97"/><g class="sp"><circle r="10" fill="#5c6a67"/><path d="M0-10V10M-10 0H10M-7-7L7 7M7-7L-7 7" stroke="#8b9a97" stroke-width="2.200"/></g><circle r="3.500" fill="#dfe6e3"/></g>`;
  const bogie = `<svg viewBox="0 0 122 46" focusable="false"><path d="M6 4H116L108 24H92L84 14H38L30 24H14Z" fill="#26302f"/>${wheel(28)}${wheel(94)}<path d="M50 16h22v9H50Z" fill="#3b4846"/></svg>`;
  const panto = `<svg viewBox="0 0 96 46" focusable="false"><path d="M14 4H82" stroke="#cfd8d5" stroke-width="4" stroke-linecap="round"/><path d="M48 5L72 24L40 41M48 5L30 20" fill="none" stroke="#9fb0ac" stroke-width="3" stroke-linejoin="round"/><path d="M20 41h56v5H20Z" fill="#44524f"/><path d="M28 34h7v8h-7ZM62 34h7v8h-7Z" fill="#a4553c"/></svg>`;
  const cabin = `<svg viewBox="0 0 170 270" preserveAspectRatio="none" focusable="false"><defs><linearGradient id="gk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c5552"/><stop offset=".55" stop-color="#17302f"/><stop offset="1" stop-color="#0f2221"/></linearGradient></defs>
<path d="M0 0H48C92 0 112 22 126 62L156 150Q168 184 168 214V270H0Z" fill="#ffd02e"/><path d="M0 0H48C92 0 112 22 126 62L129 71C112 32 92 9 48 9H0Z" fill="#fff" opacity=".55"/>
<path d="M66 24C92 26 103 42 113 68L140 146H92Q82 146 80 136L62 36Q60 24 66 24Z" fill="url(#gk)"/><path d="M84 32L112 146H98L74 29Z" fill="#fff" opacity=".13"/><path d="M114 138L96 112" stroke="#0b1514" stroke-width="2.500"/>
<path d="M0 240H168V270H0Z" fill="#2b3432"/><path d="M0 236H168V241H0Z" fill="#d99f00"/><path d="M126 190L163 180Q167 196 168 214H131Q122 204 126 190Z" fill="#1b2423"/><path d="M139 192L162 186L165 202L142 205Z" fill="#fffbe0"/><path d="M140 246H170V260H140Z" fill="#141b1a"/></svg>`;
  const ledB = t => `<span class="led">${t}</span>`;
  const seat = (name, where, who, cls = "") => {
    const b = el("button", "seat " + cls); b.type = "button"; b.innerHTML = `<span class="pane">${pet(who)}</span>`; b.append(el("b", "", ten(name))); b.setAttribute("aria-label", `${ten(name)}, ${where}`); b.setAttribute("aria-pressed", "false");
    b.style.setProperty("--i", all.length); b.onclick = () => choose(b, name, where, who); all.push(b); return b;
  };
  let mode = "", belt = null;
  // Điện thoại: một đoàn tàu liền, vuốt ngang chạy vòng tròn. Ba bản nối đuôi nhau, bản giữa là bản thật.
  function vong(track) {
    const real = el("div", "strip"), run = el("div", "belt"), bar = el("div", "vuot"); real.append(...track.children);
    const copy = () => { const c = hide(real.cloneNode(true)); c.querySelectorAll("button").forEach((b, i) => { b.tabIndex = -1; b.onclick = () => all[i].click(); (all[i].twin ||= []).push(b); }); return c; };
    // thứ tự nút trong bản sao giống hệt "all" vì cùng một cây
    const order = [...real.querySelectorAll("button")]; all.sort((a, b) => order.indexOf(a) - order.indexOf(b)); run.append(copy(), real, copy()); track.append(run);
    let x = 0, L = 1, raf = 0, down = null, moved = false, rot = 0;
    const put = nx => { rot += (nx - x) / 15; x = nx; const w = ((x % L) + L) % L; run.style.transform = `translate3d(${w - L}px,0,0)`; run.style.setProperty("--rot", rot + "rad"); };
    const dung = () => { cancelAnimationFrame(raf); raf = 0; }, soft = calm ? 0 : 480;
    const toi = nx => { dung(); const a = x, t0 = performance.now(); if (!soft) return put(nx); const f = t => { const k = Math.min(1, (t - t0) / soft); put(a + (nx - a) * (1 - (1 - k) ** 3)); raf = k < 1 ? requestAnimationFrame(f) : 0; }; raf = requestAnimationFrame(f); };
    const gan = d => { d = ((d % L) + L) % L; return d > L / 2 ? d - L : d; };                    // đường ngắn nhất theo vòng
    const size = () => { L = real.offsetWidth; };
    const giua = b => { size(); const q = b.getBoundingClientRect(); toi(x + gan(track.clientWidth / 2 - (q.left + q.width / 2 - track.getBoundingClientRect().left))); };
    track.addEventListener("pointerdown", e => { if (e.button || page.classList.contains("chay")) return; dung(); size(); down = { id: e.pointerId, x0: e.clientX, x, t: e.timeStamp, px: e.clientX, v: 0 }; moved = false; });
    track.addEventListener("pointermove", e => {
      if (!down || e.pointerId !== down.id) return; const d = e.clientX - down.x0; if (!moved && Math.abs(d) < 7) return;
      if (!moved) { moved = true; try { track.setPointerCapture(e.pointerId); } catch {} page.classList.add("davuot"); }
      const dt = Math.max(1, e.timeStamp - down.t); down.v = .7 * down.v + .3 * (e.clientX - down.px) / dt; down.t = e.timeStamp; down.px = e.clientX; put(down.x + d);
    });
    const up = e => {
      if (!down || e.pointerId !== down.id) return; let v = e.timeStamp - down.t > 80 ? 0 : Math.max(-3, Math.min(3, down.v)); down = null; if (!moved || calm) return;
      let t0 = performance.now(); const f = t => { const dt = Math.min(40, t - t0); t0 = t; put(x + v * dt); v *= .9965 ** (dt * 1.0); raf = Math.abs(v) > .02 ? requestAnimationFrame(f) : 0; }; raf = requestAnimationFrame(f);
    };
    track.addEventListener("pointerup", up); track.addEventListener("pointercancel", up);
    track.addEventListener("click", e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    track.addEventListener("wheel", e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); dung(); size(); put(x - e.deltaX); } }, { passive: false });
    track.addEventListener("scroll", () => { track.scrollLeft = 0; });
    track.addEventListener("focusin", e => { const b = e.target.closest("button"); if (b && b.matches(":focus-visible") && all.includes(b)) { const q = b.getBoundingClientRect(); if (q.left < 4 || q.right > track.clientWidth - 4) giua(b); } });
    const nut = (cls, nhan, k) => { const b = el("button", "mt " + cls); b.type = "button"; b.setAttribute("aria-label", nhan); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${k > 0 ? "M14.500 5L8 12l6.500 7" : "M9.500 5L16 12l-6.500 7"}" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>`; b.onclick = () => { size(); page.classList.add("davuot"); toi(x + k * Math.min(track.clientWidth * .75, 420)); }; return b; };
    bar.append(nut("", "Xem toa bên trái", 1), el("span", "", "Vuốt tàu để tìm chỗ của bạn"), nut("", "Xem toa bên phải", -1)); way.append(bar);
    size(); put(track.clientWidth - real.offsetWidth + parseFloat(getComputedStyle(real).paddingRight || 0) - 6); rot = 0;
    return { giua, dung };
  }
  function build() {
    const w = innerWidth, m = w >= 1080 ? "dai" : "nho"; if (m === mode || page.classList.contains("chay")) return; mode = m; belt?.dung(); belt = null; clear(); all.length = 0; way.className = "way " + m; way.replaceChildren();
    const size = [6, 6], cho = xep(size[0]), cars = [size[0]]; while (cars.reduce((a, b) => a + b) < ppl.length) cars.push(size[1]);
    let k = 0;
    cars.forEach((n, t) => {
      const track = t ? way.firstChild : el("div", "track"), car = el("div", "car" + (t ? "" : " loco")), body = el("div", "body"), decks = el("div", "decks"); decks.style.setProperty("--n", n / 2); if (!track.parentNode) way.append(track);
      for (let i = 0; i < n; i++, k++) decks.append(cho[k] ? seat(cho[k], `toa ${t + 1}, tầng ${i < n / 2 ? "trên" : "dưới"}`, thu(cho[k])) : hide(Object.assign(el("div", "seat none"), { innerHTML: '<span class="pane"></span>' })));
      const door = draw("door", `<i></i><i></i>`); body.append(decks, door);
      if (!t) { const cab = el("div", "cab"); cab.append(draw("cabs", cabin), draw("beam", ""), draw("dest", ledB("B1"))); if (lai) cab.append(seat(lai, "lái tàu", DRIVER, "drv")); else cab.append(draw("seat drv", `<span class="pane">${pet(DRIVER)}</span>`)); body.append(cab); }
      car.append(draw("roof", t === (m === "dai" ? cars.length - 1 : 0) ? panto : ""), body, draw("skirt", `<span>${LOP}</span>`), draw("bog b1", bogie), draw("bog b2", bogie)); track.append(car);
    });
    if (m === "nho") belt = vong(way.firstChild);
    gaP.then(() => way.querySelectorAll(".track").forEach(t => { if (canh() && !t.querySelector(".sky")) t.insertAdjacentHTML("afterbegin", canh()); }));
  }
  addEventListener("resize", () => page.isConnected && build());

  let stop = null;
  function clear(focus) { stop?.(); stop = null; window.B1_DU = null; const p = way.querySelector(".pick"); all.forEach(b => { b.classList.remove("pick"); b.setAttribute("aria-pressed", "false"); b.twin?.forEach(t => t.classList.remove("pick")); }); page.classList.remove("chon"); sheet.hidden = true; h1.textContent = "Tìm chỗ của bạn"; if (focus) p?.focus(); }
  function choose(b, name, no, who) {
    if (page.classList.contains("chay")) return; if (b.classList.contains("pick")) return clear(true);
    clear(); b.classList.add("pick"); b.twin?.forEach(t => t.classList.add("pick")); b.setAttribute("aria-pressed", "true"); page.classList.add("chon"); h1.textContent = `Chào ${goi(name)}!`;
    const info = el("div", "si"), at = el("p", "", "Đang xem đã học tới trạm nào…"), num = el("div", "sn"), go = el("button", "go", "Khởi hành"), no2 = el("button", "", "Đổi chỗ"), av = el("div", "sa"), d = el("b", "", "…"); at.setAttribute("role", "status");
    av.innerHTML = pet(who); info.append(el("small", "", no[0].toUpperCase() + no.slice(1)), el("b", "", ten(name)), at); num.append(el("span", "", "Trạm"), d); go.type = no2.type = "button"; const act = el("div", "sb"); act.append(go, no2);
    sheet.replaceChildren(av, info, num, act); sheet.hidden = false; go.focus({ preventScroll: true });
    if (belt) belt.giua(b); else if (!calm) b.scrollIntoView({ block: "center", behavior: "smooth" });
    stop = xem(name, (n, t) => { d.textContent = n; at.textContent = t; });
    no2.onclick = () => clear(true);
    go.onclick = () => { stop?.(); stop = null; go.disabled = no2.disabled = true; page.classList.add("chay"); setTimeout(() => { page.classList.add("vut"); }, calm ? 0 : 900); setTimeout(() => { main.replaceChildren(); start(name); }, calm ? 0 : 1750); };
  }
  page.addEventListener("keydown", ev => {
    if (ev.key === "Escape" && !sheet.hidden && !page.classList.contains("chay")) return clear(true);
    const i = all.indexOf(document.activeElement), k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key]; if (i >= 0 && k) { ev.preventDefault(); all[(i + k + all.length) % all.length].focus(); }
  });
};
