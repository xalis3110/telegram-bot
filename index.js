import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const TOKEN = "8322074516:AAHP1Oi6cu6bMW7M-UNglHJ8YPikc18ZYBg";
const ADMIN_ID = 8161911028;
const API = `https://api.telegram.org/bot${TOKEN}`;

app.post("/webhook", async (req, res) => {
  const msg = req.body.message;
  if (!msg) return res.sendStatus(200);

  const chatId = msg.chat.id;
  const text = msg.text || "";

  // 🤖 Bot avtomatik javobi
  await fetch(`${API}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: "Rahmat! Xabaringiz qabul qilindi."
    })
  });

  // 👩‍💻 Sizga (admin) xabar
  await fetch(`${API}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: ADMIN_ID,
      text: `👤 Foydalanuvchi ID: ${chatId}\n✉️ Xabar: ${text}`
    })
  });

  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT);
