const db = require("../config/db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

exports.loginTherapist = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await db.query("SELECT * FROM therapists WHERE email = ?", [
      email,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Therapist not found",
      });
    }

    const therapist = rows[0];

    // bcrypt compare
    const isMatch = await bcrypt.compare(password, therapist.password);

    console.log("PASSWORD ENTERED:", password);
    console.log("HASH FROM DB:", therapist.password);
    console.log("MATCH RESULT:", isMatch);

    const token = jwt.sign(
      {
        therapistId: therapist.id,
        email: therapist.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.json({
      success: true,
      token,
      therapist: {
        id: therapist.id,
        name: therapist.full_name,
        email: therapist.email,
      },
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server error",
    });
  }
};
