const mongoose = require('mongoose');

const lokasiSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Nama lokasi wajib diisi'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Deskripsi lokasi wajib diisi'],
    trim: true
  },
  city: {
    type: String,
    required: [true, 'Kota lokasi wajib diisi'],
    trim: true
  },
  type: {
    type: String,
    enum: {
      values: ['freshwater', 'saltwater'],
      message: 'Tipe lokasi harus freshwater atau saltwater'
    },
    required: [true, 'Tipe lokasi wajib diisi']
  },
  coordinates: {
    latitude: {
      type: Number,
      required: [true, 'Latitude wajib diisi']
    },
    longitude: {
      type: Number,
      required: [true, 'Longitude wajib diisi']
    }
  }
}, { timestamps: true });

module.exports = mongoose.model('Lokasi', lokasiSchema);