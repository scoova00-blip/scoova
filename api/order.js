// Scoova order endpoint (Vercel serverless function).
// The website sends each order here (same domain, works in Egypt),
// and this server emails it to Scoova through Resend.
//
// Needs one setting in Vercel: Settings > Environment Variables
//   RESEND_API_KEY = your Resend API key (starts with re_)

const ORDER_EMAIL = "scoova00@gmail.com"; // must be the email you signed up to Resend with
const FROM = "Scoova Orders <onboarding@resend.dev>";

const FIELDS = ["Items", "Pieces", "Scooter", "Name", "Phone", "Area", "Address", "Subtotal", "Shipping", "Total"];

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ success: "false", message: "Use POST" });
    return;
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    res.status(500).json({ success: "false", message: "RESEND_API_KEY is not set in Vercel" });
    return;
  }

  let body = req.body || {};
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }

  // keep only the order fields, trimmed and short
  const order = {};
  for (const k of FIELDS) order[k] = String(body[k] ?? "").trim().slice(0, k === "Items" ? 2000 : 500);

  if (!order.Name || !order.Phone || !order.Address || !order.Items) {
    res.status(400).json({ success: "false", message: "Missing order details" });
    return;
  }

  const rows = FIELDS.map(k =>
    `<tr><td style="padding:8px 12px;border:1px solid #ddd;font-weight:bold;background:#f7f7f7">${k}</td>` +
    `<td style="padding:8px 12px;border:1px solid #ddd">${esc(order[k]).replace(/\n/g, "<br>")}</td></tr>`
  ).join("");

  const html =
    `<h2 style="font-family:Arial,sans-serif">New Scoova order</h2>` +
    `<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:15px">${rows}</table>`;

  const text = FIELDS.map(k => `${k}: ${order[k]}`).join("\n");

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + key,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: FROM,
        to: [ORDER_EMAIL],
        subject: `New Scoova order: ${order.Pieces} ${order.Pieces === "1" ? "cover" : "covers"} for ${order.Name} (${order.Total})`,
        html,
        text
      })
    });
    const out = await r.json().catch(() => ({}));
    if (!r.ok) {
      res.status(502).json({ success: "false", message: out.message || "Email failed" });
      return;
    }
    res.status(200).json({ success: "true" });
  } catch (e) {
    res.status(502).json({ success: "false", message: "Email service unreachable" });
  }
};
