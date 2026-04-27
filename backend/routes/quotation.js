const express = require("express");
const jwt = require("jsonwebtoken");
const Quotation = require("../models/Quotation");

const router = express.Router();

// Middleware – verify JWT for protected routes
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Access denied. No token provided." });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: "Invalid or expired token." });
  }
};

// POST /api/quotations  –  Public: submit a new quotation request
router.post("/", async (req, res) => {
  try {
    const { fullName, phone, email, service, message } = req.body;

    if (!fullName || !phone || !email || !service) {
      return res.status(400).json({ error: "Full name, phone, email and service are required." });
    }

    const quotation = await Quotation.create({ fullName, phone, email, service, message });

    return res.status(201).json({
      success: true,
      message: "Your consultation request has been submitted successfully!",
      data: { id: quotation._id, fullName: quotation.fullName, service: quotation.service },
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ error: messages.join(", ") });
    }
    console.error("Error saving quotation:", err);
    return res.status(500).json({ error: "Server error. Please try again later." });
  }
});

// GET /api/quotations  –  Protected: list all quotations (admin)
router.get("/", verifyToken, async (req, res) => {
  try {
    const quotations = await Quotation.find().sort({ createdAt: -1 });
    return res.json({ success: true, count: quotations.length, data: quotations });
  } catch (err) {
    console.error("Error fetching quotations:", err);
    return res.status(500).json({ error: "Server error." });
  }
});

// GET /api/quotations/:id  –  Protected: get single quotation
router.get("/:id", verifyToken, async (req, res) => {
  try {
    const quotation = await Quotation.findById(req.params.id);
    if (!quotation) return res.status(404).json({ error: "Quotation not found." });
    return res.json({ success: true, data: quotation });
  } catch (err) {
    return res.status(500).json({ error: "Server error." });
  }
});

// PATCH /api/quotations/:id/status  –  Protected: update status
router.patch("/:id/status", verifyToken, async (req, res) => {
  try {
    const { status } = req.body;
    const quotation = await Quotation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!quotation) return res.status(404).json({ error: "Quotation not found." });
    return res.json({ success: true, data: quotation });
  } catch (err) {
    return res.status(500).json({ error: "Server error." });
  }
});

// DELETE /api/quotations/:id  –  Protected: delete a quotation
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const quotation = await Quotation.findByIdAndDelete(req.params.id);
    if (!quotation) return res.status(404).json({ error: "Quotation not found." });
    return res.json({ success: true, message: "Quotation deleted." });
  } catch (err) {
    return res.status(500).json({ error: "Server error." });
  }
});

module.exports = router;
