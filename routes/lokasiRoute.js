const express = require('express');
const router = express.Router();

const LokasiController = require('../controllers/lokasiController');
const verifyToken = require('../middlewares/verifyToken');

// Katalog jenis ikan
router.get('/fish-species', LokasiController.getFishSpecies);
router.get('/fish-species/:id', LokasiController.getFishSpeciesById);

// Lokasi memancing
router.get('/', LokasiController.getAll);
router.get('/:id', LokasiController.getById);

router.post('/', verifyToken, LokasiController.create);
router.put('/:id', verifyToken, LokasiController.update);
router.delete('/:id', verifyToken, LokasiController.remove);

module.exports = router;