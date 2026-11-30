const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const verifyToken = require('../middlewares/verifyToken');

// Registrasi dan login
router.post('/register', authController.register);
router.post('/login', authController.login);

// Profil pengguna
router.get('/users', verifyToken, authController.me);

module.exports = router;