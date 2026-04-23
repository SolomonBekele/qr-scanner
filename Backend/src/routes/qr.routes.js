const express = require("express");
const { verifyQR } = require("../controllers/qr.controller");

const router = express.Router();

router.post("/verify", verifyQR);

module.exports = router;   // ✅ VERY IMPORTANT