const express = require("express");
const Student = require("../models/Student");
const router = express.Router();
router.post("/", async (req, res) => {
  try {
    res.status(201).json(await Student.create(req.body));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
module.exports = router;
