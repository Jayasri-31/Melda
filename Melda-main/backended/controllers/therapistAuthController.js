// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const db = require("../config/db");

/* ==============================
   REGISTER THERAPIST
============================== */
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const db = require("../config/db");

/* ==============================
   REGISTER THERAPIST (FIXED)
============================== */
exports.registerTherapist = async (req, res) => {
  try {
    const {
      full_name,
      email,
      password,
      phone_code,
      phone_number,
      country,
      timezone,
      currency,
      languages,
      therapy_type,
      specialization,
      years_experience,
      about,
      profile_image,
      session_duration,
      buffer_time,
      session_price,
    } = req.body;

    console.log("BODY:", req.body);

    if (!full_name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "full_name, email, password are required",
      });
    }

    // 🔥 STEP 1: CHECK EMAIL (PROMISE STYLE)
    const [existing] = await db.execute(
      "SELECT id FROM therapists WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }

    // 🔥 STEP 2: HASH PASSWORD (SAFE NOW)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 🔥 STEP 3: INSERT
    const [result] = await db.execute(
      `INSERT INTO therapists (
        full_name,
        email,
        password,
        phone_code,
        phone_number,
        country,
        timezone,
        currency,
        languages,
        therapy_type,
        specialization,
        years_experience,
        about,
        profile_image,
        session_duration,
        buffer_time,
        session_price
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        full_name,
        email,
        hashedPassword,
        phone_code || null,
        phone_number || null,
        country || null,
        timezone || null,
        currency || null,
        JSON.stringify(languages || []),
        therapy_type || null,
        specialization || null,
        years_experience || null,
        about || null,
        profile_image || null,
        session_duration || null,
        buffer_time || null,
        session_price || null,
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Therapist registered successfully",
      therapistId: result.insertId,
    });

  } catch (err) {
    console.log("REGISTER ERROR:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

/* ==============================
   LOGIN THERAPIST
============================== */
// exports.loginTherapist = (req, res) => {
//   const { email, password } = req.body;

//   if (!email || !password) {
//     return res.status(400).json({
//       success: false,
//       message: "Email and password required",
//     });
//   }

//   const sql = "SELECT * FROM therapists WHERE email = ? LIMIT 1";

//   db.query(sql, [email], async (err, result) => {
//     if (err) {
//       console.log("DB ERROR:", err);
//       return res.status(500).json({
//         success: false,
//         message: "Database error",
//       });
//     }

//     if (!result.length) {
//       return res.status(404).json({
//         success: false,
//         message: "Therapist not found",
//       });
//     }

//     try {
//       const therapist = result[0];

//       const isMatch = await bcrypt.compare(password, therapist.password);

//       if (!isMatch) {
//         return res.status(401).json({
//           success: false,
//           message: "Invalid credentials",
//         });
//       }

//       const token = jwt.sign(
//         { therapistId: therapist.id },
//         process.env.JWT_SECRET,
//         { expiresIn: "7d" }
//       );

//       delete therapist.password;

//       return res.status(200).json({
//         success: true,
//         message: "Login successful",
//         token,
//         therapist,
//       });
//     } catch (error) {
//       console.log("LOGIN ERROR:", error);
//       return res.status(500).json({
//         success: false,
//         message: "Server error",
//       });
//     }
//   });
// };


/* ==============================
   LOGIN THERAPIST (CLEAN FIX)
============================== */
exports.loginTherapist = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required",
      });
    }

    // 🔥 STEP 1: FIND THERAPIST
    const [rows] = await db.execute(
      "SELECT * FROM therapists WHERE email = ? LIMIT 1",
      [email]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Therapist not found",
      });
    }

    const therapist = rows[0];

    // 🔥 STEP 2: VERIFY PASSWORD
    const isMatch = await bcrypt.compare(password, therapist.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // 🔥 STEP 3: CHECK JWT SECRET
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: "JWT secret not configured",
      });
    }

    // 🔥 STEP 4: GENERATE TOKEN
    const token = jwt.sign(
      { therapistId: therapist.id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // remove password before sending response
    delete therapist.password;

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      therapist,
    });

  } catch (error) {
    console.log("LOGIN ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};