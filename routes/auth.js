const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// ================= REGISTER USER =================
router.post("/register", async (req, res) => {
    const { email, password } = req.body;

    try {
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert into database
        const sql = "INSERT INTO users (email, password) VALUES (?, ?)";

        db.query(sql, [email, hashedPassword], (err, result) => {
            if (err) {
                console.log("REGISTER ERROR:", err);
                return res.status(500).json(err)
            }

            res.json("User registered successfully ✅");
        });

    } catch (error) {
        res.status(500).json(error);
    }
});


// ================= LOGIN USER =================
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, result) => {

        if (err) return res.status(500).json(err);

        if (result.length === 0) {
            return res.status(404).json("User not found");
        }

        const user = result[0];

        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            return res.status(401).json("Wrong password");
        }

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message:"Login successful✅",
            token:token,
            email:user.email
        });
    });
});


module.exports = router;