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
    <button class="btn line" type="button" data-pick="${d.id}">Order this design</button>
  </div>
</article>`).join("");

const opts = SHIPPING.map(s => `<option value="${s.id}">${esc(s.name)} · ${egp(s.fee)}</option>`).join("");
$("#area").innerHTML = opts;
$("#area2").innerHTML = opts;
$("#design").innerHTML = DESIGNS.map(d => `<option value="${d.id}">${esc(d.name)}${d.price ? " · " + egp(d.price) : ""}</option>`).join("");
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

$("#brand").innerHTML = Object.keys(SCOOTERS).concat("Other").map(k => `<option>${esc(k)}</option>`).join("");
function fillModels(){
const list = SCOOTERS[$("#brand").value] || [];
$("#msel").innerHTML = list.map(m => `<option>${esc(m)}</option>`).join("") + `<option value="__other">Other model</option>`;
$("#msel").disabled = !list.length;
showOther();
}
function showOther(){
const other = $("#brand").value === "Other" || $("#msel").value === "__other";
$("#otherWrap").hidden = !other;
}
function scooterName(){
const br = $("#brand").value, m = $("#msel").value, typed = $("#model").value.trim();
if (br === "Other") return typed;
return m === "__other" ? (typed ? br + " " + typed : "") : br + " " + m;
}
fillModels();

const findD = id => DESIGNS.find(d => d.id === id);
const findS = id => SHIPPING.find(s => s.id === id);

function update(){
const d = findD($("#design").value), s = findS($("#area2").value);
const q = Math.max(1, Math.min(20, parseInt($("#qty").value, 10) || 1));
document.querySelectorAll("#rows li").forEach(li => li.classList.toggle("on", li.dataset.a === $("#area").value));
const sub = d.price ? d.price * q : null;
$("#total").innerHTML = `
  <div><span>${esc(d.name)} × ${q}</span><span>${sub !== null ? egp(sub) : "Price on request"}</span></div>
  <div><span>Shipping to ${esc(s.name)}</span><span>${egp(s.fee)}</span></div>
  <div class="sum"><span>Total</span><span>${sub !== null ? egp(sub + s.fee) : "+ " + egp(s.fee)}</span></div>`;
return { d, s, q, sub };
}

function orderData(){
const { d, s, q, sub } = update();
return {
  _subject: `New Scoova order: ${d.name} x${q} for ${$("#name").value.trim()}`,
  _template: "table",
  _captcha: "false",
  Design: d.name,
  Quantity: q,
  Scooter: scooterName(),
  Name: $("#name").value.trim(),
  Phone: $("#phone").value.trim(),
  Area: s.name,
  Address: $("#addr").value.trim(),
  Subtotal: sub !== null ? egp(sub) : "Price on request",
  Shipping: egp(s.fee),
  Total: sub !== null ? egp(sub + s.fee) : "+ " + egp(s.fee)
};
}

$("#send").addEventListener("click", async () => {
const miss = [["#name","your name"],["#phone","your phone"],["#addr","your address"]].filter(([s]) => !$(s).value.trim()).map(x => x[1]);
if (!scooterName()) miss.unshift("your scooter model");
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
["#name","#phone","#addr","#model"].forEach(s => { $(s).value = ""; });
$("#qty").value = 1;
$("#done").hidden = true; $("#send").hidden = false;
document.querySelector(".order .note").hidden = false;
update();
});

$("#brand").addEventListener("change", () => { fillModels(); update(); });
$("#msel").addEventListener("change", () => { showOther(); update(); });
$("#area").addEventListener("change", () => { $("#area2").value = $("#area").value; update(); });
$("#area2").addEventListener("change", () => { $("#area").value = $("#area2").value; update(); });
["#design","#qty","#model","#name","#phone","#addr"].forEach(s => $(s).addEventListener("input", () => { $("#err").textContent = ""; update(); }));
document.querySelectorAll("[data-pick]").forEach(b => b.addEventListener("click", () => {
$("#design").value = b.dataset.pick; update();
$("#order").scrollIntoView({ behavior: "smooth", block: "start" });
}));
document.querySelectorAll(".links a").forEach(a => a.addEventListener("click", () => { $("#mt").checked = false; }));
update();