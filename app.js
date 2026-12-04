require('dotenv').config();

const dns = require('dns');
if (process.env.DNS_SERVERS) {
  dns.setServers(process.env.DNS_SERVERS.split(',').map((server) => server.trim()));
}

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
let databaseConnection;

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

app.use(async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      if (mongoose.connection.readyState === 0) {
        databaseConnection = null;
      }

      if (!databaseConnection) {
        databaseConnection = mongoose.connect(process.env.MONGO_URI)
          .catch((error) => {
            databaseConnection = null;
            throw error;
          });
      }

      await databaseConnection;
    }

    next();
  } catch (error) {
    next(error);
  }
});

// Konfigurasi Cloudinary
// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET
// });

// Endpoint utama
app.get('/', (req, res) => {
  res.json({
    message: 'Mancing API berjalan',
    status: 'success'
  });
});

// Pemasangan Routes
app.use('/auth', authRoute);
app.use('/lokasi', LokasiRoute);
app.use('/foto', FotoRoute);

// Middleware error
app.use(notFoundHandler);
app.use(errorHandler);

// Koneksi MongoDB dan menjalankan server
const PORT = process.env.PORT || 3000;

if (require.main === module) {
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
}

module.exports = app;