// // const db = require('../config/db');

// // const bcrypt = require('bcrypt');
// // const jwt = require('jsonwebtoken');
// // const transporter = require('../config/mailer');

// // // ✅ REGISTER
// // exports.register = async (req, res) => {
// //   const { name, email, password, contact, gender, age } = req.body;

// //   try {
// //     const hashedPassword = await bcrypt.hash(password, 10);

// //     await db.execute(
// //       `INSERT INTO users (name, email, contact, gender, age, password_hash)
// //        VALUES (?, ?, ?, ?, ?, ?)`,
// //       [name, email, contact, gender, age, hashedPassword]
// //     );

// //     res.status(201).json({ message: 'User registered ✅' });
// //   } catch (err) {
// //     res.status(500).json(err);
// //   }
// // };


// // // ✅ LOGIN (Sign In)
// // exports.login = async (req, res) => {
// //   const { email, password } = req.body;

// //   try {
// //     const [rows] = await db.execute(
// //       'SELECT * FROM users WHERE email = ?',
// //       [email]
// //     );

// //     const user = rows[0];

// //     if (!user) return res.status(404).json({ message: 'User not found' });

// //     const isMatch = await bcrypt.compare(password, user.password_hash);

// //     if (!isMatch)
// //       return res.status(400).json({ message: 'Wrong password' });

// //     const token = jwt.sign(
// //       { id: user.id },
// //       process.env.JWT_SECRET,
// //       { expiresIn: '1d' }
// //     );

// //     res.json({ message: 'Login successful ✅', token });

// //   } catch (err) {
// //     res.status(500).json(err);
// //   }
// // };


// // // ✅ LOGOUT (Sign Out)
// // exports.logout = async (req, res) => {
// //   await db.execute(
// //     'UPDATE users SET token = NULL WHERE id = ?',
// //     [req.user.id]
// //   );

// //   res.json({ message: 'Logged out ✅' });
// // };

// // //FORGET Password

// // const crypto = require('crypto');

// // // ✅ FORGOT PASSWORD

// // exports.forgotPassword = async (req, res) => {
// //   const { email } = req.body;

// //   // 1. check user
// //   const [rows] = await db.execute(
// //     'SELECT * FROM users WHERE email = ?',
// //     [email]
// //   );

// //   if (!rows.length) {
// //     return res.status(404).json({ message: 'User not found ❌' });
// //   }

// //   // 2. generate token
// //   const resetToken = Math.random().toString(36).substring(2, 10);

// //   // 3. store in DB
// //   await db.execute(
// //     'UPDATE users SET reset_token = ? WHERE email = ?',
// //     [resetToken, email]
// //   );

// //   console.log("RESET TOKEN:", resetToken); // debug

// //   // 🔥 4. SEND EMAIL (THIS IS WHERE YOUR CODE GOES)
// //   await transporter.sendMail({
// //     from: '"Melda App" <no-reply@melda.com>',
// //     to: email,
// //     subject: 'Password Reset',
// //     text: `Your reset token is: ${resetToken}`
// //   });

// //   // 5. response
// //   res.json({ message: 'Reset email sent ✅' });
// // };


// // // ✅ RESET PASSWORD
// // exports.resetPassword = async (req, res) => {
// //   const { token, newPassword } = req.body;

// //   const [rows] = await db.execute(
// //     'SELECT * FROM users WHERE reset_token = ? AND reset_expires > NOW()',
// //     [token]
// //   );

// //   if (!rows.length)
// //     return res.status(400).json({ message: 'Invalid/Expired token ❌' });

// //   const hashedPassword = await bcrypt.hash(newPassword, 10);

// //   await db.execute(
// //     `UPDATE users 
// //      SET password_hash = ?, reset_token = NULL, reset_expires = NULL 
// //      WHERE id = ?`,
// //     [hashedPassword, rows[0].id]
// //   );

// //   res.json({ message: 'Password reset successful ✅' });
// // };


// const db = require('../config/db');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const crypto = require('crypto');
// const transporter = require('../config/mailer');


// // ================= REGISTER =================
// exports.register = async (req, res) => {
//   const { name, email, password, contact, gender, age } = req.body;

//   try {
//     const [existing] = await db.execute(
//       'SELECT * FROM users WHERE email = ?',
//       [email]
//     );

//     if (existing.length > 0) {
//       return res.status(400).json({ message: 'Email already exists ❌' });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     await db.execute(
//       `INSERT INTO users (name, email, contact, gender, age, password_hash)
//        VALUES (?, ?, ?, ?, ?, ?)`,
//       [name, email, contact, gender, age, hashedPassword]
//     );

//     res.status(201).json({ message: 'User registered ✅' });

//   } catch (err) {
//     res.status(500).json(err);
//   }
// };


// // ================= LOGIN =================
// exports.login = async (req, res) => {
//   const { email, password } = req.body;
//   console.log(email,password);

//   try {
//     const [rows] = await db.execute(
//       'SELECT * FROM users WHERE email = ?',
//       [email]
//     );

//     const user = rows[0];

//     if (!user) {
//       return res.status(404).json({ message: 'User not found ❌' });
//     }

//     const isMatch = await bcrypt.compare(password, user.password_hash);

//     if (!isMatch) {
//       return res.status(400).json({ message: 'Wrong password ❌' });
//     }

//     const token = jwt.sign(
//       { id: user.id },
//       process.env.JWT_SECRET,
//       { expiresIn: '1d' }
//     );

//     // ✅ STORE TOKEN (important for logout/session control)
//     await db.execute(
//       'UPDATE users SET token = ? WHERE id = ?',
//       [token, user.id]
//     );

//     res.json({
//       message: 'Login successful ✅',
//       token
//     });

//   } catch (err) {
//     res.status(500).json(err);
//   }
// };


// // ================= LOGOUT =================
// exports.logout = async (req, res) => {
//   try {
//     await db.execute(
//       'UPDATE users SET token = NULL WHERE id = ?',
//       [req.user.id]
//     );

//     res.json({ message: 'Logged out successfully ✅' });

//   } catch (err) {
//     res.status(500).json(err);
//   }
// };


// // ================= FORGOT PASSWORD =================
// exports.forgotPassword = async (req, res) => {
//   const { email } = req.body;

//   try {
//     const [rows] = await db.execute(
//       'SELECT * FROM users WHERE email = ?',
//       [email]
//     );

//     if (!rows.length) {
//       return res.status(404).json({ message: 'User not found ❌' });
//     }

//     const resetToken = crypto.randomBytes(32).toString('hex');

//     // ⏱️ expiry = 2 minutes
//     const expiry = new Date(Date.now() + 2 * 60 * 1000);

//     await db.execute(
//       'UPDATE users SET reset_token = ?, reset_expires = ? WHERE email = ?',
//       [resetToken, expiry, email]
//     );

//     console.log("RESET TOKEN:", resetToken);

//     await transporter.sendMail({
//       from: '"Melda App" <no-reply@melda.com>',
//       to: email,
//       subject: 'Password Reset',
//       text: `Your reset token is: ${resetToken}`
//     });

//     res.json({ message: 'Reset email sent ✅' });

//   } catch (err) {
//     res.status(500).json(err);
//   }
// };


// // ================= RESET PASSWORD =================
// exports.resetPassword = async (req, res) => {
//   const { token, newPassword } = req.body;

//   try {
//     const [rows] = await db.execute(
//       'SELECT * FROM users WHERE reset_token = ? AND reset_expires > NOW()',
//       [token]
//     );

//     if (!rows.length) {
//       return res.status(400).json({ message: 'Invalid or expired token ❌' });
//     }

//     const hashedPassword = await bcrypt.hash(newPassword, 10);

//     await db.execute(
//       `UPDATE users 
//        SET password_hash = ?, reset_token = NULL, reset_expires = NULL 
//        WHERE id = ?`,
//       [hashedPassword, rows[0].id]
//     );

//     res.json({ message: 'Password reset successful ✅' });

//   } catch (err) {
//     res.status(500).json(err);
//   }
// };


////////////////////////////////
const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const transporter = require('../config/mailer');

// ================= LOGIN =================
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    const user = rows[0];

    if (!user) {
      return res.status(404).json({ message: 'User not found ❌' });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res.status(400).json({ message: 'Wrong password ❌' });
    }

    // ✅ include role in JWT
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // ✅ store token (for logout/session control)
    await db.execute(
      'UPDATE users SET token = ? WHERE id = ?',
      [token, user.id]
    );

    res.json({
      message: 'Login successful ✅',
      token,
      role: user.role   // 🔥 IMPORTANT
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Server error ❌' });
  }
};


// ================= LOGOUT =================
exports.logout = async (req, res) => {
  try {
    await db.execute(
      'UPDATE users SET token = NULL WHERE id = ?',
      [req.user.id]
    );

    res.json({ message: 'Logged out successfully ✅' });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Server error ❌' });
  }
};


exports.getProfile = async (req, res) => {
  const { id, role } = req.user;

  try {
    if (role === 'user') {
      const [rows] = await db.execute(
        'SELECT * FROM users WHERE id = ?',
        [id]
      );
      return res.json(rows[0]);
    }

    if (role === 'therapist') {
      const [rows] = await db.execute(
        'SELECT * FROM therapists WHERE user_id = ?',
        [id]
      );
      return res.json(rows[0]);
    }

    if (role === 'admin') {
      return res.json({ message: 'Admin dashboard access' });
    }

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Server error ❌' });
  }
};


// ================= FORGOT PASSWORD =================
// exports.forgotPassword = async (req, res) => {
//   const { email } = req.body;

//   try {
//     const [rows] = await db.execute(
//       'SELECT * FROM users WHERE email = ?',
//       [email]
//     );

//     if (!rows.length) {
//       return res.status(404).json({ message: 'User not found ❌' });
//     }

//     const resetToken = crypto.randomBytes(32).toString('hex');

//     const expiry = new Date(Date.now() + 2 * 60 * 1000); // 2 min

//     await db.execute(
//       'UPDATE users SET reset_token = ?, reset_expires = ? WHERE email = ?',
//       [resetToken, expiry, email]
//     );

//     console.log("RESET TOKEN:", resetToken);

//     await transporter.sendMail({
//       from: '"Melda App" <no-reply@melda.com>',
//       to: email,
//       subject: 'Password Reset',
//       text: `Your reset token is: ${resetToken}`
//     });

//     res.json({ message: 'Reset email sent ✅' });

//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ message: 'Server error ❌' });
//   }
// };


// // ================= RESET PASSWORD =================
// exports.resetPassword = async (req, res) => {
//   const { token, newPassword } = req.body;

//   try {
//     const [rows] = await db.execute(
//       'SELECT * FROM users WHERE reset_token = ? AND reset_expires > NOW()',
//       [token]
//     );

//     if (!rows.length) {
//       return res.status(400).json({ message: 'Invalid or expired token ❌' });
//     }

//     const hashedPassword = await bcrypt.hash(newPassword, 10);

//     await db.execute(
//       `UPDATE users 
//        SET password_hash = ?, reset_token = NULL, reset_expires = NULL 
//        WHERE id = ?`,
//       [hashedPassword, rows[0].id]
//     );

//     res.json({ message: 'Password reset successful ✅' });

//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ message: 'Server error ❌' });
//   }
// };

exports.forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const [rows] = await db.execute(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "User not found ❌" });
    }

    // 🔥 Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // 🔐 Hash OTP before storing
    const hashedOTP = await bcrypt.hash(otp, 10);

    // ⏱️ Expiry (10 minutes)
    const expiry = new Date(Date.now() + 10 * 60 * 1000);

    await db.execute(
      "UPDATE users SET reset_token = ?, reset_expires = ? WHERE email = ?",
      [hashedOTP, expiry, email]
    );

    console.log("OTP (for testing):", otp);

    // 📧 Send OTP
    await transporter.sendMail({
      from: '"Melda App" <no-reply@melda.com>',
      to: email,
      subject: "Password Reset OTP",
      text: `Your OTP is: ${otp}. It expires in 10 minutes.`,
    });

    res.json({ message: "OTP sent to email ✅" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error ❌" });
  }
};
exports.verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const [rows] = await db.execute(
      "SELECT * FROM users WHERE email = ? AND reset_expires > NOW()",
      [email]
    );

    if (!rows.length) {
      return res.status(400).json({ message: "OTP expired ❌" });
    }

    const user = rows[0];

    const isMatch = await bcrypt.compare(otp, user.reset_token);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid OTP ❌" });
    }

    // ✅ mark verified (temporary flag)
    await db.execute(
      "UPDATE users SET reset_token = 'VERIFIED' WHERE email = ?",
      [email]
    );

    res.json({ message: "OTP verified ✅" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error ❌" });
  }
};
exports.resetPassword = async (req, res) => {
  const { email, newPassword } = req.body;

  try {
    const [rows] = await db.execute(
      "SELECT * FROM users WHERE email = ? AND reset_token = 'VERIFIED'",
      [email]
    );

    if (!rows.length) {
      return res.status(400).json({ message: "OTP not verified ❌" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await db.execute(
      `UPDATE users 
       SET password_hash = ?, reset_token = NULL, reset_expires = NULL 
       WHERE email = ?`,
      [hashedPassword, email]
    );

    res.json({ message: "Password reset successful ✅" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error ❌" });
  }
};
exports.updatePassword = async (req, res) => {
  const userId = req.user.id; // from JWT middleware
  const { oldPassword, newPassword } = req.body;
  console.log(userId);

  try {
    // 1. Get current user
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE id = ?',
      [userId]
    );

    if (!rows.length) {
      return res.status(404).json({ message: 'User not found ❌' });
    }

    const user = rows[0];

    // 2. Verify old password
    const isMatch = await bcrypt.compare(oldPassword, user.password_hash);

    if (!isMatch) {
      return res.status(400).json({ message: 'Old password is incorrect ❌' });
    }

    // 3. Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // 4. Update password
    await db.execute(
      'UPDATE users SET password_hash = ? WHERE id = ?',
      [hashedPassword, userId]
    );

    res.json({ message: 'Password updated successfully ✅' });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Server error ❌' });
  }
};