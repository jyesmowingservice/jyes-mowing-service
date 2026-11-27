export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, phone, address, size, service, date, time, details } = req.body || {};

  if (!name || !phone || !address || !date || !time) {
    return res.status(400).json({ error: "Please complete all required fields." });
  }

  const message = `
🌿 NEW MOWING BOOKING REQUEST

Name: ${name}
Phone: ${phone}
Address: ${address}
Yard size: ${size || "Not specified"}
Service: ${service || "Not specified"}
Date: ${date}
Time: ${time}
Details: ${details || "None"}

Status: PENDING APPROVAL
`;

  const telegramResponse = await fetch(
    `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text: message
      })
    }
  );

  if (!telegramResponse.ok) {
    return res.status(500).json({ error: "Could not send Telegram notification." });
  }

  return res.status(200).json({ success: true });
}
