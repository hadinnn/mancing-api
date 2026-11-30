const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const { errorHttp } = require('../middlewares/errorHandler');

const SALT_ROUNDS = 10;
const PASSWORD_MIN = 8;

// POST /api/auth/register
exports.register = async (req, res) => {
  const { username, password } = req.body;

  if (typeof username !== 'string' || !username.trim()) {
    throw errorHttp(400, 'Username wajib diisi');
  }

  if (typeof password !== 'string' || password.length < PASSWORD_MIN) {
    throw errorHttp(
      400,
      `Password minimal ${PASSWORD_MIN} karakter`
    );
  }

  const hashed = await bcrypt.hash(password, SALT_ROUNDS);

  const user = await User.create({
    username,
    password: hashed
  });

  res.status(201).json({
    id: user._id,
    username: user.username,
    role: user.role
  });
};

// POST /api/auth/login
exports.login = async (req, res) => {
  const { username, password } = req.body;

  if (
    typeof username !== 'string' ||
    typeof password !== 'string'
  ) {
    throw errorHttp(400, 'Username dan password wajib diisi');
  }

  const user = await User.findOne({
    username: username.trim().toLowerCase()
  }).select('+password');

  const cocok = user
    ? await bcrypt.compare(password, user.password)
    : false;

  if (!cocok) {
    throw errorHttp(401, 'Username atau password salah');
  }

  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    }
  );

  res.json({
    message: 'Login berhasil',
    token
  });
};

// GET /api/users/profile
exports.me = (req, res) => {
  res.json({
    id: req.user.id,
    username: req.user.username,
    role: req.user.role
  });
};