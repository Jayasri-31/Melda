// const db = require("../db");
// exports.getUserProfile = (req, res) => {
//   const { userId } = req.params;

//   if (!userId) {
//     return res.status(400).json({
//       success: false,
//       message: "User ID is required",
//     });
//   }

//   const sql = `
//     SELECT 
//       id,
//       name,
//       email,
//       contact,
//       gender,
//       role,
//       is_active
//     FROM users
//     WHERE id = ?
//   `;

//   db.query(sql, [userId], (err, rows) => {
//     if (err) {
//       return res.status(500).json({
//         success: false,
//         message: err.message,
//       });
//     }

//     if (rows.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     return res.json({
//       success: true,
//       data: rows[0],
//     });
//   });
// };

// // ==============================
// // UPDATE USER PROFILE
// // ==============================
// exports.updateUserProfile = (req, res) => {
//   const { userId } = req.params;
//   const { name, contact, gender } = req.body;

//   if (!userId) {
//     return res.status(400).json({
//       success: false,
//       message: "User ID is required",
//     });
//   }

//   if (!name) {
//     return res.status(400).json({
//       success: false,
//       message: "Name is required",
//     });
//   }

//   const sql = `
//     UPDATE users
//     SET name = ?, contact = ?, gender = ?
//     WHERE id = ? AND is_active = TRUE
//   `;

//   db.query(sql, [name, contact || null, gender || null, userId], (err, result) => {
//     if (err) {
//       return res.status(500).json({
//         success: false,
//         message: err.message,
//       });
//     }

//     return res.json({
//       success: true,
//       message: "Profile updated successfully",
//     });
//   });
// };

const db = require("../db");

// ==============================
// GET USER PROFILE
// ==============================
exports.getUserProfile = (req, res) => {
  const { userId } = req.params;
  console.log("view profile from fornt-end");

  if (!userId) {
    return res.status(400).json({
      success: false,
      message: "User ID is required",
    });
  }

  const sql = `
    SELECT 
      id,
      name,
      email,
      contact,
      gender,
      role,
      is_active,
      is_premium,
      premium_expires_at
    FROM users
    WHERE id = ?
  `;

  db.query(sql, [userId], (err, rows) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    console.log(rows[0]);
   return res
  .status(200)
  .json({
    success: true,
    data: rows[0],
  });

  });
};

// ==============================
// UPDATE USER PROFILE
// ==============================
exports.updateUserProfile = (req, res) => {
  const { userId } = req.params;
  const { name, contact, gender } = req.body;

  if (!userId) {
    return res.status(400).json({
      success: false,
      message: "User ID is required",
    });
  }

  const allowedGenders = [
    "male",
    "female",
    "other",
    "prefer_not_to_say",
  ];

  if (gender && !allowedGenders.includes(gender)) {
    return res.status(400).json({
      success: false,
      message: "Invalid gender value",
    });
  }

  const sql = `
    UPDATE users
    SET
      name = COALESCE(?, name),
      contact = COALESCE(?, contact),
      gender = COALESCE(?, gender)
    WHERE id = ? AND is_active = TRUE
  `;

  db.query(sql, [name, contact, gender, userId], (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found or inactive",
      });
    }

    return res.json({
      success: true,
      message: "Profile updated successfully",
    });
  });
};


