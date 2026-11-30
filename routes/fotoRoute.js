const express = require('express');
const router = express.Router();

const FotoController = require('../controllers/fotoController');
const verifyToken = require('../middlewares/verifyToken');

// Semua endpoint foto memerlukan login
router.use(verifyToken);

router.post('/', FotoController.create);
router.get('/', FotoController.getAll);
router.get('/:id', FotoController.getById);
router.put('/:id', FotoController.update);
router.delete('/:id', FotoController.remove);

module.exports = router;