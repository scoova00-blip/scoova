// Scoova order endpoint (Vercel serverless function).
// The website sends each order here (same domain, works in Egypt),
// and this server forwards it by email to Scoova through FormSubmit.

const ORDER_EMAIL = "scoova00@gmail.com"; // the email that receives the orders
const SITE = "https://scoova-eg.vercel.app";

const FIELDS = ["Design", "Quantity", "Scooter", "Name", "Phone", "Area", "Address", "Subtotal", "Shipping", "Total"];

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ success: "false", message: "Use POST" });
    return;
  }

  let body = req.body || {};
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }

  // keep only the order fields, trimmed and short
  const order = {};
  for (const k of FIELDS) order[k] = String(body[k] ?? "").trim().slice(0, 500);

  if (!order.Name || !order.Phone || !order.Address || !order.Design) {
    res.status(400).json({ success: "false", message: "Missing order details" });
    return;
  }

  const payload = {
    _subject: `New Scoova order: ${order.Design} x${order.Quantity} for ${order.Name}`,
    _template: "table",
    _captcha: "false",
    ...order
  };

  try {
    const r = await fetch("https://formsubmit.co/ajax/" + ORDER_EMAIL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Origin": SITE,
        "Referer": SITE + "/"
      },
      body: JSON.stringify(payload)
    });
    const out = await r.json().catch(() => ({}));
    res.status(r.ok ? 200 : 502).json(out);
  } catch (e) {
    res.status(502).json({ success: "false", message: "Email service unreachable" });
  }
};
