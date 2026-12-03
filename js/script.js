/* Scoova website script
   To change prices, designs, shipping fees, the order email or social links,
   edit the "EDIT HERE" block below. */

/* ======= EDIT HERE: brand info ======= */
const ORDER_URL = "/api/order";  // orders go to our own server (api/order.js), which emails them to Scoova
const LINKS = { tiktok: "https://www.tiktok.com/@scoova_eg", instagram: "https://www.instagram.com/scoova_eg", facebook: "https://www.facebook.com/share/1CUndhLjDY/" };
const DESIGNS = [
{ id: "cap",     name: "Batta Cap",     note: "The crew duck with his cap and crowns", tag: "", price: 250, was: 300, img: "images/cap.jpg" },
{ id: "scooter", name: "Batta Scooter", note: "Duck on a scooter, full speed",          tag: "New",         price: 250, was: 300, img: "images/scooter.jpg" },
{ id: "goyard",  name: "Goyard",        note: "Classic chevron pattern, clean and luxe", tag: "",           price: 250, was: 300, img: "images/goyard.jpg" },
{ id: "refaey",  name: "Refaey",        note: "The legend himself, for the bold",       tag: "Best seller",            price: 250, was: 300, img: "images/refaey.jpg" },
{ id: "girl",    name: "Just Girl",     note: "Pink bows and hearts on black",          tag: "For her",     price: 250, was: 300, img: "images/girl.jpg" }
];
const SCOOTERS = {
"Keeway": ["Keet 150", "Vieste 125", "Vieste 150", "Vieste 200", "Vieste 300", "Vieste 125 XDV", "Vieste 300 XDV", "Versilia 150", "Sixties 300", "Icon 150"],
"SYM": ["Jet 14", "Jet X", "Jet 4", "Jet 50 Evo", "Symphony S", "Symphony ST", "SR 150", "Fiddle II", "NHT 180", "Orbit", "Joymax Z", "Cruisym", "ADX 125", "T2 250i"],
"Zontes": ["M125", "M310", "M350", "350D", "350E", "368G", "501G"],
"Honda": ["Dio", "PCX", "Vario", "ADV 160"],
"Yamaha": ["NMAX", "Aerox", "XMAX"],
"Vespa": ["Primavera", "Sprint", "GTS"],
"Kymco": ["Agility", "Like 150", "Downtown"]
};
const SHIPPING = [
{ id: "alex",  name: "Alexandria",                fee: 50 },
{ id: "cairo", name: "Cairo",                     fee: 100 },
{ id: "gcai",  name: "Greater Cairo (Outskirts)", fee: 120 },
{ id: "other", name: "Other Governorates",        fee: 150 }
];
/* ===================================== */

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const egp = n => n.toLocaleString("en-US") + " EGP";

$("#yr").textContent = new Date().getFullYear();

$("#pgrid").innerHTML = DESIGNS.map(d => `
<article class="p">
  <div class="ph"><img src="${d.img}" alt="${esc(d.name)} seat cover on a scooter">${d.tag ? `<span class="tag">${esc(d.tag)}</span>` : ""}</div>
  <div class="pb">
    <h3>${esc(d.name)}</h3>
    <small>${esc(d.note)}</small>
    ${d.price ? `<div class="price">${egp(d.price)}${d.was ? ` <s>${egp(d.was)}</s><em>Save ${egp(d.was - d.price)}</em>` : ""}</div>` : `<div class="price ask">Price on request</div>`}
    <button class="btn line" type="button" data-add="${d.id}">Add to cart</button>
  </div>
</article>`).join("");

const opts = SHIPPING.map(s => `<option value="${s.id}">${esc(s.name)} · ${egp(s.fee)}</option>`).join("");
$("#area").innerHTML = opts;
$("#area2").innerHTML = opts;
$("#rows").innerHTML = SHIPPING.map(s => `<li data-a="${s.id}"><span>${esc(s.name)}</span><b>${egp(s.fee)}</b></li>`).join("");

const icons = {
tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z"/></svg>',
instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v6h4v-6h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8z"/></svg>',
whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>'
};
const contacts = [
{ k: "tiktok", label: "TikTok", text: LINKS.tiktok ? "@scoova_eg" : "Link coming soon", href: LINKS.tiktok },
{ k: "instagram", label: "Instagram", text: LINKS.instagram ? "@scoova_eg" : "Link coming soon", href: LINKS.instagram },
{ k: "facebook", label: "Facebook", text: LINKS.facebook ? "Scoova on Facebook" : "Link coming soon", href: LINKS.facebook }
];
$("#cgrid").innerHTML = contacts.filter(c => c.href).map(c => `
<a class="c" ${c.href ? `href="${esc(c.href)}" target="_blank" rel="noopener"` : ""}>${icons[c.k]}<b>${c.label}</b><span>${esc(c.text)}</span></a>`).join("");

/* ===== One scooter per cover ===== */
const BRANDS = Object.keys(SCOOTERS).concat("Other");
const sco = {};   // remembers each cover's scooter: key "design-n" -> { brand, model, typed }
const units = () => cart.flatMap(i => Array.from({ length: i.q }, (_, n) => ({ id: i.id, key: i.id + "-" + n })));
function getSco(key){
if (!sco[key]) sco[key] = { brand: BRANDS[0], model: SCOOTERS[BRANDS[0]][0], typed: "" };
return sco[key];
}
function scooterOf(key){
const v = getSco(key), typed = v.typed.trim();
if (v.brand === "Other") return typed;
return v.model === "__other" ? (typed ? v.brand + " " + typed : "") : v.brand + " " + v.model;
}
function renderScooters(){
const list = units();
if (!list.length) { $("#scooters").innerHTML = ""; return; }
$("#scooters").innerHTML = `<label>${list.length === 1 ? "Your scooter" : "Scooter for each cover"}</label>` + list.map((u, i) => {
  const v = getSco(u.key), d = findD(u.id), models = SCOOTERS[v.brand] || [];
  const other = v.brand === "Other" || v.model === "__other";
  return `<div class="sc">
    <p class="sct"><span>${list.length > 1 ? "Cover " + (i + 1) : "Cover"}</span> ${esc(d.name)}</p>
    <div class="two">
      <div><label for="b-${u.key}">Brand</label><select id="b-${u.key}" data-k="${u.key}" data-f="brand">${BRANDS.map(b => `<option${b === v.brand ? " selected" : ""}>${esc(b)}</option>`).join("")}</select></div>
      <div><label for="m-${u.key}">Model</label><select id="m-${u.key}" data-k="${u.key}" data-f="model"${models.length ? "" : " disabled"}>${models.map(m => `<option${m === v.model ? " selected" : ""}>${esc(m)}</option>`).join("")}<option value="__other"${v.model === "__other" ? " selected" : ""}>Other model</option></select></div>
    </div>
    <div${other ? "" : " hidden"}><label for="t-${u.key}">Type the scooter model</label><input id="t-${u.key}" data-k="${u.key}" data-f="typed" value="${esc(v.typed)}" placeholder="e.g. Haojue NMAX 200" autocomplete="off"></div>
  </div>`;
}).join("");
}
document.addEventListener("change", e => {
const el = e.target.closest("#scooters [data-k]"); if (!el) return;
const v = getSco(el.dataset.k);
if (el.dataset.f === "brand") { v.brand = el.value; v.model = (SCOOTERS[v.brand] || [])[0] || "__other"; renderScooters(); }
if (el.dataset.f === "model") { v.model = el.value; renderScooters(); }
$("#err").textContent = "";
});
document.addEventListener("input", e => {
const el = e.target.closest('#scooters [data-f="typed"]'); if (!el) return;
getSco(el.dataset.k).typed = el.value; $("#err").textContent = "";
});

const findD = id => DESIGNS.find(d => d.id === id);
const findS = id => SHIPPING.find(s => s.id === id);

/* ===== Cart ===== */
let cart = [];
try { cart = JSON.parse(localStorage.getItem("scoova-cart") || "[]").filter(i => findD(i.id) && i.q > 0); } catch (e) { cart = []; }
function saveCart(){ try { localStorage.setItem("scoova-cart", JSON.stringify(cart)); } catch (e) {} }
const pieces = () => cart.reduce((n, i) => n + i.q, 0);
const subtotal = () => cart.reduce((n, i) => n + (findD(i.id).price || 0) * i.q, 0);

function addItem(id){
const it = cart.find(i => i.id === id);
if (it) it.q = Math.min(20, it.q + 1); else cart.push({ id, q: 1 });
saveCart(); renderCart();
toast(findD(id).name + " added to cart");
}
function setQty(id, q){
const it = cart.find(i => i.id === id); if (!it) return;
it.q = Math.max(0, Math.min(20, q));
if (!it.q) cart = cart.filter(i => i.id !== id);
saveCart(); renderCart();
}

function itemsHTML(){
if (!cart.length) return `<p class="empty">Your cart is empty. <a href="#designs" class="y">Pick a design</a></p>`;
return cart.map(i => {
  const d = findD(i.id);
  return `<div class="ci">
    <img src="${d.img}" alt="">
    <div class="cinfo"><b>${esc(d.name)}</b><small>${egp(d.price)} each</small>
      <div class="qty">
        <button type="button" data-q="${d.id}" data-d="-1" aria-label="Less ${esc(d.name)}">−</button>
        <span>${i.q}</span>
        <button type="button" data-q="${d.id}" data-d="1" aria-label="More ${esc(d.name)}">+</button>
      </div>
    </div>
    <div class="cright"><b>${egp(d.price * i.q)}</b><button type="button" class="rm" data-rm="${d.id}">Remove</button></div>
  </div>`;
}).join("");
}

function renderCart(){
const html = itemsHTML();
$("#cartList").innerHTML = html;
$("#orderCart").innerHTML = html;
renderScooters();
const n = pieces();
$("#badge").textContent = n;
$("#badge").hidden = !n;
$("#dSub").textContent = egp(subtotal());
$("#checkout").classList.toggle("off", !n);
update();
}

function update(){
const s = findS($("#area2").value);
document.querySelectorAll("#rows li").forEach(li => li.classList.toggle("on", li.dataset.a === $("#area").value));
const sub = subtotal(), n = pieces();
$("#total").innerHTML = n ? `
  <div><span>${n} ${n === 1 ? "cover" : "covers"}</span><span>${egp(sub)}</span></div>
  <div><span>Shipping to ${esc(s.name)}</span><span>${egp(s.fee)}</span></div>
  <div class="sum"><span>Total</span><span>${egp(sub + s.fee)}</span></div>` : `
  <div><span>Add a design to see your total</span><span></span></div>`;
return { s, sub, n };
}

function orderData(){
const { s, sub, n } = update();
return {
  Items: units().map((u, i) => { const d = findD(u.id); return `${i + 1}. ${d.name} for ${scooterOf(u.key)} (${egp(d.price)})`; }).join("\n"),
  Pieces: n,
  Scooter: [...new Set(units().map(u => scooterOf(u.key)))].join(", "),
  Name: $("#name").value.trim(),
  Phone: $("#phone").value.trim(),
  Area: s.name,
  Address: $("#addr").value.trim(),
  Subtotal: egp(sub),
  Shipping: egp(s.fee),
  Total: egp(sub + s.fee)
};
}

let tt;
function toast(msg){
const t = $("#toast"); t.textContent = msg; t.classList.add("show");
clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200);
}
function openCart(){ $("#drawer").classList.add("open"); $("#drawer").setAttribute("aria-hidden", "false"); $("#shade").hidden = false; }
function closeCart(){ $("#drawer").classList.remove("open"); $("#drawer").setAttribute("aria-hidden", "true"); $("#shade").hidden = true; }

$("#send").addEventListener("click", async () => {
const miss = [["#name","your name"],["#phone","your phone"],["#addr","your address"]].filter(([s]) => !$(s).value.trim()).map(x => x[1]);
const noSco = units().map((u, i) => scooterOf(u.key) ? 0 : i + 1).filter(Boolean);
if (noSco.length) miss.unshift(units().length > 1 ? "the scooter model for cover " + noSco.join(", ") : "your scooter model");
if (!cart.length) miss.unshift("at least one design to your cart");
if (miss.length) { $("#err").textContent = "Please add " + miss.join(", ") + "."; return; }
if (!/^01[0125][0-9]{8}$/.test($("#phone").value.replace(/\s/g, ""))) { $("#err").textContent = "Please enter a valid Egyptian mobile number (11 digits, starts with 01)."; return; }
const btn = $("#send");
btn.disabled = true; btn.textContent = "Sending…"; $("#err").textContent = "";
try {
  const data = orderData();
  const res = await fetch(ORDER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(data)
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok || String(out.success) === "false") {
    if (/activat/i.test(out.message || "")) throw new Error("activation");
    throw new Error(out.message || "failed");
  }
  cart = []; saveCart(); renderCart();
  $("#dName").textContent = data.Name;
  $("#dPhone").textContent = data.Phone;
  $("#done").hidden = false;
  btn.hidden = true;
  document.querySelector(".order .note").hidden = true;
  $("#done").scrollIntoView({ behavior: "smooth", block: "center" });
} catch (e) {
  $("#err").textContent = e.message === "activation"
    ? "Our order system is being switched on. Please try again in a few minutes."
    : "Your order didn't go through. Check your internet and try again.";
} finally {
  btn.disabled = false; btn.textContent = "Place order";
}
});

$("#again").addEventListener("click", () => {
["#name","#phone","#addr"].forEach(s => { $(s).value = ""; });
Object.keys(sco).forEach(k => delete sco[k]);
$("#done").hidden = true; $("#send").hidden = false;
document.querySelector(".order .note").hidden = false;
update();
});

$("#area").addEventListener("change", () => { $("#area2").value = $("#area").value; update(); });
$("#area2").addEventListener("change", () => { $("#area").value = $("#area2").value; update(); });
["#name","#phone","#addr"].forEach(s => $(s).addEventListener("input", () => { $("#err").textContent = ""; update(); }));
document.querySelectorAll("[data-add]").forEach(b => b.addEventListener("click", () => {
addItem(b.dataset.add);
$("#err").textContent = "";
b.textContent = "Added ✓"; b.classList.add("added");
setTimeout(() => { b.textContent = "Add to cart"; b.classList.remove("added"); }, 1400);
}));
document.addEventListener("click", e => {
const q = e.target.closest("[data-q]"), r = e.target.closest("[data-rm]");
if (q) { const it = cart.find(i => i.id === q.dataset.q); if (it) setQty(it.id, it.q + Number(q.dataset.d)); }
if (r) setQty(r.dataset.rm, 0);
});
$("#cartBtn").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#keep").addEventListener("click", closeCart);
$("#shade").addEventListener("click", closeCart);
$("#checkout").addEventListener("click", closeCart);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeCart(); });
document.querySelectorAll(".links a").forEach(a => a.addEventListener("click", () => { $("#mt").checked = false; }));
renderCart();