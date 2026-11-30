const mongoose = require('mongoose');

const fotoSchema = new mongoose.Schema({
  fotoUrl: {
    type: String,
    required: [true, 'URL foto wajib diisi'],
    trim: true
  },
  fishSpecies: {
    type: String,
    required: [true, 'Jenis ikan wajib diisi'],
    trim: true
  },
  weight: {
    type: Number,
    min: [0, 'Berat tidak boleh negatif']
  },
  length: {
    type: Number,
    min: [0, 'Panjang tidak boleh negatif']
  },
  description: {
    type: String,
    trim: true
  },
  lokasi: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lokasi',
    required: [true, 'Lokasi memancing wajib diisi']
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Pengguna wajib diisi']
  },
  caughtAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('Foto', fotoSchema);