// const jwt = require("jsonwebtoken");

// module.exports = (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;

//     if (!authHeader) {
//       return res.status(401).json({
//         success: false,
//         message: "No token provided",
//       });
//     }

//     const token = authHeader.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid token",
//       });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     console.log("DECODED TOKEN:", decoded);

//     // IMPORTANT
//     req.user = decoded;

//     next();
//   } catch (error) {
//     console.log("AUTH ERROR:", error);

//     return res.status(401).json({
//       success: false,
//       message: "Unauthorized",
//     });
//   }
// };



const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "No token",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    console.log("DECODED TOKEN:", decoded);

    req.therapist = decoded;

    next();
  } catch (error) {
    console.log("AUTH ERROR:", error);

    res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};