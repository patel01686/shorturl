// For nanoid v3 (CommonJS support). If you use v5, switch to import/export
const express = require("express");
const { nanoid } = require("nanoid"); 

const app = express();
const PORT = process.env.PORT || 3000;

// In-memory store
const urls = {};

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Homepage with premium UI
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// Shorten URL route
app.post("/shorten", (req, res) => {
  const longUrl = req.body.url;
  const id = nanoid(6);
  urls[id] = longUrl;
  const shortUrl = `${req.protocol}://${req.get("host")}/${id}`;

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Short URL Generated</title>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
      <style>
        body {
          background: linear-gradient(135deg, #43cea2, #185a9d);
          color: white;
          font-family: 'Poppins', sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          margin: 0;
        }
        .result-box {
          background: linear-gradient(to right, #43cea2, #185a9d);
          border-radius: 15px;
          padding: 40px;
          text-align: center;
          max-width: 600px;
          box-shadow: 0 15px 30px rgba(0,0,0,0.2);
        }
        .short-url {
          font-size: 1.5rem;
          font-weight: 600;
          background: rgba(255, 255, 255, 0.2);
          padding: 15px 25px;
          border-radius: 10px;
          display: inline-block;
          margin: 20px 0;
          word-break: break-all;
        }
        .short-url a {
          color: white;
          text-decoration: none;
        }
        a.btn-back {
          display: inline-block;
          margin-top: 20px;
          padding: 10px 20px;
          border-radius: 8px;
          background: white;
          color: #185a9d;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s;
        }
        a.btn-back:hover {
          background: #f1f1f1;
        }
      </style>
    </head>
    <body>
      <div class="result-box">
        <h2><i class="fas fa-check-circle"></i> Your Short URL</h2>
        <p class="short-url"><a href="${shortUrl}" target="_blank">${shortUrl}</a></p>
        <br>
        <a href="/" class="btn-back"><i class="fas fa-arrow-left"></i> Shorten Another</a>
      </div>
    </body>
    </html>
  `);
});

// Redirect route
app.get("/:id", (req, res) => {
  const longUrl = urls[req.params.id];
  if (longUrl) {
    res.redirect(longUrl);
  } else {
    res.status(404).send("❌ URL not found!");
  }
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
