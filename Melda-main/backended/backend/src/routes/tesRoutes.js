const express = require("express");
const router = express.Router();
const db = require("../db");
const authController = require("../controller/userAuth"); // use require consistently
const profile=require("../controller/profile");
// Test route
router.get("/test", (req, res) => {
  res.json({ message: "Routes working ✅" });
});

// User register
router.post("/userRegister", authController.registerUser);

// User login
router.post("/userLogin", authController.loginUser);

//User profile
router.get("/profile/:userId", profile.getUserProfile);
router.put("/profile/:userId", profile.updateUserProfile);

// Show tables (DB test)
router.get("/tables", (req, res) => {
  db.query("SHOW TABLES", (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

module.exports = router;
