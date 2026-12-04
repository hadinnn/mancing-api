const Lokasi = require('../models/lokasiModel');
const { errorHttp } = require('../middlewares/errorHandler');

// Katalog jenis ikan sementara
const fishSpecies = [
  { id: 1, name: 'Lele', scientificName: 'Clarias', category: 'freshwater' },
  { id: 2, name: 'Gurame', scientificName: 'Osphronemus goramy', category: 'freshwater' },
  { id: 3, name: 'Ikan Mas', scientificName: 'Cyprinus carpio', category: 'freshwater' },
  { id: 4, name: 'Kakap', scientificName: 'Lutjanus', category: 'saltwater' },
  { id: 5, name: 'Tuna', scientificName: 'Thunnus', category: 'saltwater' }
];

// POST /api/lokasi
exports.create = async (req, res) => {
  const data = await Lokasi.create(req.body);
  res.status(201).json(data);
};

// GET /api/lokasi
exports.getAll = async (req, res) => {
  const filter = {};

  if (req.query.city) {
    filter.city = new RegExp(req.query.city, 'i');
  }

  if (req.query.type) {
    filter.type = req.query.type;
  }

  const data = await Lokasi.find(filter).sort({ createdAt: -1 });

  res.json({
    count: data.length,
    data
  });
};

// GET /api/lokasi/:id  
exports.getById = async (req, res) => {
  const data = await Lokasi.findById(req.params.id);

  if (!data) {
    throw errorHttp(404, 'Lokasi memancing tidak ditemukan');
  }

  res.json(data);
};

// PUT /api/lokasi/:id
exports.update = async (req, res) => {
  const data = await Lokasi.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      returnDocument: 'after',
      runValidators: true
    }
  );

  if (!data) {
    throw errorHttp(404, 'Lokasi memancing tidak ditemukan');
  }

  res.json(data);
};

// DELETE /api/lokasi/:id
exports.remove = async (req, res) => {
  const data = await Lokasi.findByIdAndDelete(req.params.id);

  if (!data) {
    throw errorHttp(404, 'Lokasi memancing tidak ditemukan');
  }

  res.status(204).send();
};

// GET /api/fish-species
exports.getFishSpecies = (req, res) => {
  let data = fishSpecies;

  if (req.query.category) {
    data = data.filter(
      (fish) => fish.category === req.query.category
    );
  }

  res.json({
    count: data.length,
    data
  });
};

// GET /api/fish-species/:id
exports.getFishSpeciesById = (req, res) => {
  const data = fishSpecies.find(
    (fish) => fish.id === Number(req.params.id)
  );

  if (!data) {
    throw errorHttp(404, 'Jenis ikan tidak ditemukan');
  }

  res.json(data);
};