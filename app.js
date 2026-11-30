require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cloudinary = require('cloudinary').v2;

// Import Middleware
const logger = require('./middlewares/logger');
const {
  notFoundHandler,
  errorHandler
} = require('./middlewares/errorHandler');

// Import Routes
const authRoute = require('./routes/authRoute');
const LokasiRoute = require('./routes/lokasiRoute');
const FotoRoute = require('./routes/fotoRoute');

// Validasi environment variable
if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET belum diatur pada file .env');
}

if (!process.env.MONGO_URI) {
  throw new Error('MONGO_URI belum diatur pada file .env');
}

// Inisialisasi Express
const app = express();

// Middleware
app.use(logger);

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*'
}));

app.use(express.json());

app.use((req, res, next) => {
  req.body ??= {};
  next();
});

// Konfigurasi Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Endpoint utama
app.get('/', (req, res) => {
  res.json({
    message: 'Mancing API berjalan',
    status: 'success'
  });
});

// Pemasangan Routes
app.use('/api', authRoute);
app.use('/lokasi', LokasiRoute);
app.use('/foto', FotoRoute);

// Middleware error
app.use(notFoundHandler);
app.use(errorHandler);

// Koneksi MongoDB dan menjalankan server
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB berhasil terhubung');

    app.listen(PORT, () => {
      console.log(`Server berjalan pada http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Gagal menghubungkan MongoDB:', error.message);
    process.exit(1);
  });