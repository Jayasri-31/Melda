const express = require('express');
const router = express.Router();
const auth = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const profile=require("../controllers/profileController");
const authRegister=require("../controllers/registerController");

router.post('/register', authRegister.register);
router.post('/login', auth.login);

// router.post('/logout', auth.logout);
router.post('/logout', authMiddleware, auth.logout);
router.post('/forgot-password', auth.forgotPassword);
router.post('/reset-password', auth.resetPassword);
router.put('/update-password',authMiddleware,auth.updatePassword);
router.post("/verifyOTP",auth.verifyOTP);
router.get('/profile', authMiddleware, profile.getProfile);
router.put('/profile', authMiddleware, profile.updateProfile);
////
/////


///////
module.exports = router;