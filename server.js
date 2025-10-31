import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";
import serverless from "serverless-http";

dotenv.config();

const app = express();


app.use(cors({
  origin: ["https://www.corefactors.ai", "http://localhost:5500"]
}));

app.use(express.json());

// ---------- Sender API Proxy ----------
app.post("/sender", async (req, res) => {
  const { name = "", email } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  try {
    const response = await fetch("https://api.sender.net/v2/subscribers", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.SENDER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        first_name: name,
        source: "Newsletter Blogs API",
        tags: ["dGKEw8", "g-gyyg6B"],
      }),
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("❌ Error sending to Sender:", err);
    res.status(500).json({
      error: "Internal server error",
      details: err.message,
    });
  }
});

export const handler = serverless(app);
