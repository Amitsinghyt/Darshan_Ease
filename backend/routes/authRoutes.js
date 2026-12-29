const express = require('express');
const { registerUser, authUser, logoutUser, updateProfile, changePassword } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login',    authUser);
router.post('/logout',   logoutUser);
router.put('/profile',   protect, updateProfile);
router.put('/password',  protect, changePassword);

module.exports = router;
