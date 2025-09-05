const express = require('express');
const mappingController = require('../controllers/mappingController');
const { authenticate } = require('../middlewares/auth');
const router = express.Router();

router.post('/', authenticate, mappingController.assignDoctor);
router.delete('/:id', authenticate, mappingController.removeDoctor);

router.get('/', mappingController.getAll);
router.get('/:patientId', mappingController.findDoctorsForPatient);

module.exports = router;