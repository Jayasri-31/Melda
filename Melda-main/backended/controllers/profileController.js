// // controllers/profileController.js
// const db = require('../config/db');

// // ================= GET PROFILE =================
// exports.getProfile = async (req, res) => {
//   try {
//     console.log("PROFILE REQUEST BY USER ID:", req.user.id);

//     const [rows] = await db.execute(
//       `SELECT id, name, email, contact, gender, age, role
//        FROM users WHERE id = ?`,
//       [req.user.id]
//     );

//     // ✅ FIRST check safely
//     if (!rows || rows.length === 0) {
//       console.log("NO USER FOUND");
//       return res.status(404).json({ message: "User not found ❌" });
//     }

//     const user = rows[0];

//     console.log("PROFILE DATA:", user);

//     return res.json(user);

//   } catch (err) {
//     console.log("GET PROFILE ERROR:", err);
//     return res.status(500).json({ message: "Server error ❌" });
//   }
// };

// // ================= UPDATE PROFILE =================
// exports.updateProfile = async (req, res) => {
//   const { name, contact, gender, age } = req.body;

//   try {
//     await db.execute(
//       `UPDATE users
//        SET name = ?, contact = ?, gender = ?, age = ?
//        WHERE id = ?`,
//       [
//         name || null,
//         contact || null,
//         gender || null,
//         age || null,
//         req.user.id
//       ]
//     );

//     console.log("PROFILE UPDATED SUCCESS");

//     res.json({ message: "Profile updated ✅" });

//   } catch (err) {
//     console.log("UPDATE PROFILE ERROR:", err);
//     res.status(500).json({ message: "Server error ❌" });
//   }
// };



const db = require('../config/db');

exports.getProfile = async (req, res) => {
  try {
    console.log("PROFILE REQUEST BY USER ID:", req.user.id);

    const [rows] = await db.execute(
      `SELECT 
        id,
        name,
        email,
        contact,
        gender,
        dob,
        currency,
        is_premium,
        premium_expires_at,
        CASE 
          WHEN dob IS NOT NULL 
          THEN TIMESTAMPDIFF(YEAR, dob, CURDATE())
          ELSE NULL
        END AS age
       FROM users 
       WHERE id = ?`,
      [req.user.id]
    );

    // ✅ safety check
    if (!rows || rows.length === 0) {
      return res.status(404).json({ message: "User not found ❌" });
    }

    const user = rows[0];

    // ✅ normalize + format
    const response = {
      id: user.id,
      name: user.name || "",
      email: user.email,
      contact: user.contact || "",
      gender: user.gender || null,
      dob: user.dob || null,

      age: user.age ?? null,
      currency: user.currency??null,
      premium_expires_at: user.premium_expires_at || null,
    };
    console.log("dob",response.dob);
    console.log("PROFILE DATA:", response);

    return res.json(response);

  } catch (err) {
    console.log("GET PROFILE ERROR:", err);
    return res.status(500).json({ message: "Server error ❌" });
  }
};


// ================= UPDATE PROFILE =================
// exports.updateProfile = async (req, res) => {
//   const { name, contact, gender, age } = req.body;

//   try {
//     // ✅ fetch existing user (to avoid overwriting with null)
//     const [rows] = await db.execute(
//       `SELECT name, contact, gender, age, currency FROM users WHERE id = ?`,
//       [req.user.id]
//     );

//     if (!rows.length) {
//       return res.status(404).json({ message: "User not found ❌" });
//     }

//     const existing = rows[0];

//     // ✅ validation
//     if (age && (age < 1 || age > 120)) {
//       return res.status(400).json({ message: "Invalid age ❌" });
//     }

//     if (gender && !["male", "female", "other"].includes(gender)) {
//       return res.status(400).json({ message: "Invalid gender ❌" });
//     }

//     // ✅ keep old values if not provided
//     const updatedName = name ?? existing.name;
//     const updatedContact = contact ?? existing.contact;
//     const updatedGender = gender ?? existing.gender;
//     const updatedAge = age ?? existing.age;
//     const UpdatedCurrency=currency?? existing.currency;

//     await db.execute(
//       `UPDATE users
//        SET name = ?, contact = ?, gender = ?, age = ?,currency=?
//        WHERE id = ?`,
//       [
//         updatedName,
//         updatedContact,
//         updatedGender,
//         updatedAge,
//         UpdatedCurrency,
//         req.user.id
//       ]
//     );

//     console.log("PROFILE UPDATED SUCCESS");

//     res.json({ message: "Profile updated ✅" });

//   } catch (err) {
//     console.log("UPDATE PROFILE ERROR:", err);
//     res.status(500).json({ message: "Server error ❌" });
//   }
// };

exports.updateProfile = async (req, res) => {
  const { name, contact, gender, age, currency } = req.body;

  try {
    const [rows] = await db.execute(
      `SELECT name, contact, gender, age, currency FROM users WHERE id = ?`,
      [req.user.id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "User not found ❌" });
    }

    const existing = rows[0];

    // validation
    if (age && (age < 1 || age > 120)) {
      return res.status(400).json({ message: "Invalid age ❌" });
    }

    if (gender && !["male", "female", "other"].includes(gender)) {
      return res.status(400).json({ message: "Invalid gender ❌" });
    }

    // fallback values
    const updatedName = name ?? existing.name;
    const updatedContact = contact ?? existing.contact;
    const updatedGender = gender ?? existing.gender;
    const updatedAge = age ?? existing.age;
    const updatedCurrency = currency ?? existing.currency;

    await db.execute(
      `UPDATE users
       SET name = ?, contact = ?, gender = ?, age = ?, currency = ?
       WHERE id = ?`,
      [
        updatedName,
        updatedContact,
        updatedGender,
        updatedAge,
        updatedCurrency,
        req.user.id,
      ]
    );

    console.log("PROFILE UPDATED SUCCESS");

    return res.json({ message: "Profile updated ✅" });

  } catch (err) {
    console.log("UPDATE PROFILE ERROR:", err);
    return res.status(500).json({ message: "Server error ❌" });
  }
};