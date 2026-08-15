
// const jwt = require("jsonwebtoken");
// const db = require("../config/db");

// module.exports = async (req, res, next) => {
//   console.log("➡️ Incoming request:", req.method, req.url);

//   try {
//     const authHeader = req.headers.authorization;
//     console.log("Auth Header:", authHeader);

//     // 1. Check header
//     if (!authHeader) {
//       return res.status(401).json({ message: "No token ❌" });
//     }

//     // 2. Check format safely
//     const parts = authHeader.split(" ");
//     if (parts.length !== 2 || parts[0] !== "Bearer") {
//       return res.status(401).json({ message: "Invalid token format ❌" });
//     }

//     const token = parts[1];
//     console.log("Token extracted:", token);

//     // 3. Verify JWT safely
//     let decoded;
//     try {
//       decoded = jwt.verify(token, process.env.JWT_SECRET);
//     } catch (err) {
//       console.log("❌ JWT verify failed:", err.message);
//       return res.status(401).json({ message: "Invalid token ❌" });
//     }

//     console.log("Decoded token:", decoded);

//     // 4. Validate decoded payload
//     if (!decoded?.id) {
//       return res.status(401).json({ message: "Invalid token payload ❌" });
//     }

//     // 5. DB check
//     const [rows] = await db.execute(
//       "SELECT id, role, token FROM users WHERE id = ?",
//       [decoded.id]
//     );

//     console.log("DB result:", rows);

//     if (!rows || rows.length === 0) {
//       return res.status(401).json({ message: "User not found ❌" });
//     }

//     // 6. Token match check (safe)
//     if (rows[0].token && rows[0].token !== token) {
//       return res.status(401).json({ message: "Session expired ❌" });
//     }

//     // 7. Attach user
//     req.user = {
//       id: rows[0].id,
//       role: rows[0].role,
//     };

//     console.log("✅ Auth success");
//     next();

//   } catch (err) {
//     console.log("🔥 AUTH CRASH:", err);
//     return res.status(500).json({ message: "Server error" });
//   }
// };
const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  console.log("➡️ Incoming request:", req.method, req.url);

  try {
    const authHeader = req.headers.authorization;
    console.log("Auth Header:", authHeader);

    // 1. Check header
    if (!authHeader) {
      return res.status(401).json({ message: "No token ❌" });
    }

    // 2. Validate format
    const parts = authHeader.split(" ");

    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return res.status(401).json({ message: "Invalid token format ❌" });
    }

    // 3. Extract & clean token
    const token = parts[1].trim();

    console.log("Token extracted:", token);

    // 4. Verify JWT
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      console.log("❌ JWT verify failed:", err.message);
      return res.status(401).json({ message: "Invalid token ❌" });
    }

    console.log("Decoded token:", decoded);

    // 5. Validate payload
    if (!decoded?.id) {
      return res.status(401).json({ message: "Invalid token payload ❌" });
    }

    // 6. Attach user to request
    req.user = {
      id: decoded.id,
      role: decoded.role,
    };

    console.log("✅ Auth success");

    return next();

  } catch (err) {
    console.log("🔥 AUTH CRASH:", err);
    return res.status(500).json({ message: "Server error" });
  }
};