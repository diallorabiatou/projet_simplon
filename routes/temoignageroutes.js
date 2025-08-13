const express = require('express');
const router = express.Router();
const controller = require('../controllers/temoignageContr');
const verifyAdmin = require('../middleware/verifyAdmin');

router.post('/', controller.ajouterTemoignage);
router.get('/', controller.listerTemoignages);
router.put('/:id/valider',verifyAdmin, controller.validerTemoignage);
//router.delete('/:id',verifyAdmin, controller.supprimerTemoignage);

module.exports = router;