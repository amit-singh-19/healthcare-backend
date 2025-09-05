const express = require('express');
const patientController = require('../controllers/patientController');
const { authenticate } = require('../middlewares/auth');
const router = express.Router();

router.post('/', authenticate, patientController.addPatient);
router.get('/', authenticate, patientController.getAllPatients);
router.get('/:id', authenticate, patientController.getPatientDetail);
router.put('/:id', authenticate, patientController.updatePatient);
router.delete('/:id', authenticate, patientController.deletePatient);

module.exports = router;