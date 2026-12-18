const express = require("express");
const router = express.Router();

const { showHome, calculate } = require("../controllers/bmiController");

router.get("/", showHome);
router.post("/calculate-bmi", calculate);

module.exports = router;