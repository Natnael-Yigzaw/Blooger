const express = require("express");
const helmet = require("helmet");
require("dotenv").config();
const connectDb = require("./config/db");

const app = express();

// Security headers: prevent clickjacking / UI redressing
app.use(
  helmet({
    frameguard: { action: "deny" },
    contentSecurityPolicy: false,
  })
);
app.use((req, res, next) => {
  res.setHeader("Content-Security-Policy", "frame-ancestors 'none'");
  next();
});

connectDb();

app.listen(3000, () => {
  console.log(`Server is running on port ${3000}`);
});
