const db = require('../config/db');
const bcrypt = require('bcrypt');


exports.register = async (req, res) => {
  try {
    console.log("RAW BODY:", req.body); // 👈 DEBUG

    const body = req.body || {}; // 🔥 SAFETY LAYER

    const name = body.name;
    const email = body.email;
    const password = body.password;
    const contact = body.contact;
    const gender = body.gender;
    const age = body.age;
    const dob = body.dob;
    const country = body.country;
    const language = body.language;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const bcrypt = require("bcrypt");

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.execute(
      `INSERT INTO users 
      (name, email, contact, gender, age, dob, country, language, password_hash, is_active, is_premium, role, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0, 'user', NOW(), NOW())`,
      [
        name,
        email,
        contact || null,
        gender || "other",
        age || null,
        dob || null,
        country || null,
        language || "English",
        hashedPassword,
      ]
    );

    return res.json({
      message: "User registered successfully",
      userId: result.insertId,
    });

  } catch (err) {
    console.log("REGISTER ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
};