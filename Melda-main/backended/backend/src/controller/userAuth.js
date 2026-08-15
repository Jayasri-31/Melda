const bcrypt = require("bcrypt");
const db = require("../db");

// REGISTER

exports.registerUser = async (req, res) => {
  const { name, email, password, gender, contact } = req.body;
  console.log(req.body);

  // 1. Validate input
  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Name, email, and password are required"
    });
  }

  try {
    // 2. Check if user/email already exists
    const checkSql = "SELECT * FROM users WHERE email = ?";
    db.query(checkSql, [email], async (checkErr, results) => {
      if (checkErr) {
        return res.status(500).json({ error: checkErr.message });
      }

      if (results.length > 0) {
        // User already exists
        return res.status(409).json({
          message: "User already exists. This email is already registered."
        });
      }

      // 3. Hash the password
      const hashedPassword = await bcrypt.hash(password, 10);

      // 4. Insert new user
      const insertSql = `
        INSERT INTO users (name, email, password_hash, gender, contact)
        VALUES (?, ?, ?, ?, ?)
      `;
      db.query(
        insertSql,
        [name, email, hashedPassword, gender || null, contact || null],
        (insertErr) => {
          if (insertErr) {
            return res.status(500).json({ error: insertErr.message });
          }

          // Success
          console.log("User registered successfully");
          res.status(201).json({
            message: "User registered successfully"
          });
        }
      );
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// LOGIN
// exports.loginUser = (req, res) => {
//   const { email, password } = req.body;

//   if (!email || !password) {
//     return res.status(400).json({
//       message: "Email and password are required"
//     });
//   }

//   const sql = "SELECT * FROM users WHERE email = ?";

//   db.query(sql, [email], async (err, rows) => {
//     if (err) return res.status(500).json(err);

//     if (rows.length === 0) {
//       return res.status(401).json({ message: "Invalid credentials" });
//     }

//     const user = rows[0];
//     const isMatch = await bcrypt.compare(password, user.password_hash);

//     if (!isMatch) {
//       return res.status(401).json({ message: "Invalid credentials" });
//     }

//     res.json({
//       message: "Login successful",
//       userId: user.id,
//       name: user.name
//     });
//   });
// };
exports.loginUser = (req, res) => {
  const { email, password } = req.body; // now req.body will exist

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], async (err, rows) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }

    if (rows.length === 0) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    return res.json({
      success: true,
      message: "Login successful",
      userId: user.id,
      name: user.name,
    });
  });
};
