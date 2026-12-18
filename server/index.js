const path = require("path");
const express = require("express");
const { sendToSupport } = require("./support");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(
  express.static(path.join(__dirname, "..", "public"), {
    extensions: ["html"],
  }),
);

app.post("/contact", (req, res) => {
  const name = (req.body.name || "").trim();
  const email = (req.body.email || "").trim();
  const message = (req.body.message || "").trim();
  const startTime = Number(req.body.form_time || "");
  const endTime = Math.floor(Date.now() / 1000);
  const honeypot = (req.body.website || "").trim();

  const elapsedTime = endTime - startTime;

  if (
    honeypot ||
    startTime === 0 ||
    elapsedTime < 3 ||
    !Number.isFinite(startTime)
  ) {
    return res.json({ ok: true });
  }

  if (!name || !email || !message) {
    return res.status(400).json({
      ok: false,
      error: "Please fill in your name, email and message.",
    });
  }

  sendToSupport({ name, email, message });
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Calico Media site running at http://localhost:${PORT}`);
});
