const express = require("express");
const Student = require("../models/Student");
const router = express.Router();
router.get("/", async (req, res) => {
  try {
    res.json(await Student.find().sort({ name: 1 }));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
