const express = require("express");
const jwt = require("jsonwebtoken");
const Lead = require("../models/Lead");

const router = express.Router();

// 🔐 Token middleware
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Access denied." });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(403).json({ error: "Invalid token." });
  }
};

// ✅ POST create lead (public)
router.post("/", async (req, res) => {
  try {
    const { fullName, phone, email, interest } = req.body;

    if (!fullName || !phone || !email) {
      return res.status(400).json({ error: "Full name, phone and email are required." });
    }

    const lead = await Lead.create({ fullName, phone, email, interest });

    return res.status(201).json({
      success: true,
      message: "Lead saved successfully",
      data: lead,
    });
  } catch (err) {
    console.error("Error saving lead:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// ✅ GET ALL leads (admin dashboard)  ⭐ FIXED RESPONSE
router.get("/all", verifyToken, async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });

    return res.json({
      success: true,
      count: leads.length,
      data: leads,
    });
  } catch (err) {
    console.error("Error fetching leads:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// ✅ UPDATE lead status
router.patch("/:id/status", verifyToken, async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!lead) return res.status(404).json({ error: "Lead not found." });

    return res.json({
      success: true,
      data: lead,
    });
  } catch (err) {
    console.error("Error updating lead:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// ✅ DELETE lead
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) return res.status(404).json({ error: "Lead not found." });

    return res.json({
      success: true,
      message: "Lead deleted successfully",
    });
  } catch (err) {
    console.error("Error deleting lead:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;