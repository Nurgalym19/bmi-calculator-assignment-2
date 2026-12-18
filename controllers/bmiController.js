const { calculateBMI } = require("../models/bmiModel");
const fs = require("node:fs/promises");
const path = require("path");

async function showHome(req, res) {
    try {
        const html = await fs.readFile(
            path.join(__dirname, "../public/index.html"),
            "utf8"
        );

        res.status(200).send(html);
    } catch (error) {
        res.status(500).json({
            error: "Server error"
        });
    }
}

function calculate(req, res) {
    const weight = Number(req.body?.weight);
    const height = Number(req.body?.height);

    if (!Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 || height <= 0) {

        return res.status(400).json({
            error: "Enter valid positive numbers"
        });
    }

    const result = calculateBMI(weight, height);

    res.status(200).json(result);
}

module.exports = { showHome, calculate };