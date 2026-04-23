const express = require("express");
const cors = require("cors");
const qrRoutes = require("./routes/qr.routes");

const app = express();

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5173",
  "https://localhost:5173",
  "http://10.172.180.224:5173",
  "https://10.172.180.224:5173"
];

const corsOptions = {
  origin: function (origin, callback) {

    // Allow server-to-server requests (no origin header)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 86400
};

app.use(cors(corsOptions));

// Explicitly handle preflight for all routes
// app.options('*', cors(corsOptions));

app.use(express.json());
console.log("CORS configured with allowed origins:")
app.use("/qr", qrRoutes);

module.exports = app;