const express = require('express');
const doctorController = require('../controllers/doctorController');
const { authenticate } = require('../middlewares/auth');
const router = express.Router();

router.post('/', authenticate, doctorController.addDoctor);
router.put('/:id', authenticate, doctorController.updateDoctor);
router.delete('/:id', authenticate, doctorController.deleteDoctor);

router.get('/', doctorController.getAllDoctor);
router.get('/:id', doctorController.getDoctorDetail);

module.exports = router;