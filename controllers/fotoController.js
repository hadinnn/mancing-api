const Foto = require('../models/fotoModel');
const Lokasi = require('../models/lokasiModel');
const { errorHttp } = require('../middlewares/errorHandler');

const FIELD_BOLEH_DIPILIH = [
  'fotoUrl',
  'fishSpecies',
  'weight',
  'length',
  'description',
  'lokasi',
  'user',
  'caughtAt',
  'createdAt'
];

// POST /api/foto
exports.create = async (req, res) => {
  const { lokasi } = req.body;

  if (!lokasi) {
    throw errorHttp(400, 'Lokasi memancing wajib diisi');
  }

  const lokasiAda = await Lokasi.exists({ _id: lokasi });

  if (!lokasiAda) {
    throw errorHttp(400, 'Lokasi memancing tidak ditemukan');
  }

  const data = await Foto.create({
    ...req.body,
    user: req.user.id
  });

  res.status(201).json(data);
};

// GET /api/foto
exports.getAll = async (req, res) => {
  const filter = {};

  if (req.query.lokasi) {
    filter.lokasi = req.query.lokasi;
  }

  if (req.query.fishSpecies) {
    filter.fishSpecies = new RegExp(req.query.fishSpecies, 'i');
  }

  if (req.query.user) {
    filter.user = req.query.user;
  }

  let select = '';

  if (req.query.fields) {
    const fields = String(req.query.fields)
      .split(',')
      .map((field) => field.trim());

    if (!fields.every((field) => FIELD_BOLEH_DIPILIH.includes(field))) {
      throw errorHttp(
        400,
        `fields hanya boleh: ${FIELD_BOLEH_DIPILIH.join(', ')}`
      );
    }

    select = fields.join(' ');
  }

  const query = Foto.find(filter)
    .select(select)
    .sort({ createdAt: -1 });

  if (!select || select.split(' ').includes('lokasi')) {
    query.populate('lokasi', 'name city type');
  }

  if (!select || select.split(' ').includes('user')) {
    query.populate('user', 'username');
  }

  const data = await query;

  res.json({
    count: data.length,
    data
  });
};

// GET /api/foto/:id
exports.getById = async (req, res) => {
  const data = await Foto.findById(req.params.id)
    .populate('lokasi')
    .populate('user', 'username');

  if (!data) {
    throw errorHttp(404, 'Foto hasil tangkapan tidak ditemukan');
  }

  res.json(data);
};

// PUT /api/foto/:id
exports.update = async (req, res) => {
  const perubahan = { ...req.body };

  delete perubahan.user;

  if (perubahan.lokasi) {
    const lokasiAda = await Lokasi.exists({
      _id: perubahan.lokasi
    });

    if (!lokasiAda) {
      throw errorHttp(400, 'Lokasi memancing tidak ditemukan');
    }
  }

  const data = await Foto.findOneAndUpdate(
    {
      _id: req.params.id,
      user: req.user.id
    },
    perubahan,
    {
      returnDocument: 'after',
      runValidators: true
    }
  );

  if (!data) {
    throw errorHttp(404, 'Data foto tidak ditemukan atau bukan milik Anda');
  }

  res.json(data);
};

// DELETE /api/foto/:id
exports.remove = async (req, res) => {
  const data = await Foto.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id
  });

  if (!data) {
    throw errorHttp(404, 'Data foto tidak ditemukan atau bukan milik Anda');
  }

  res.status(204).send();
};