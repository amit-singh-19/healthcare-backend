const { PatientDoctor, Patient, Doctor } = require('../models');

exports.assignDoctor = async (req, res) => {
  try {
    const { patientId, doctorId } = req.body;
    if (!patientId || !doctorId) {
      return res.status(400).send({ message: "PatientId and DoctorId are required." });
    }

    const mapping = await PatientDoctor.create({ patientId, doctorId });
    res.status(201).send({ message: "Doctor assigned to patient successfully!", mapping });
  } catch (error) {
    res.status(500).send({ message: "Error creating mapping.", error: error.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const mappings = await PatientDoctor.findAll();
    res.status(200).send(mappings);
  } catch (error) {
    res.status(500).send({ message: "Error retrieving mappings.", error: error.message });
  }
};

exports.findDoctorsForPatient = async (req, res) => {
  try {
    const patientId = req.params.patientId;
    const patient = await Patient.findByPk(patientId, {
      include: [{
        model: Doctor,
        through: { attributes: [] } 
      }]
    });

    if (!patient) {
      return res.status(404).send({ message: "Patient not found." });
    }
    res.status(200).send(patient.Doctors); 
  } catch (error) {
    res.status(500).send({ message: "Error retrieving doctors for patient.", error: error.message });
  }
};

exports.removeDoctor = async (req, res) => {
  try {
    const deleted = await PatientDoctor.destroy({
      where: { id: req.params.id }
    });

    if (deleted) {
      res.status(200).send({ message: "Mapping deleted successfully." });
    } else {
      res.status(404).send({ message: "Mapping not found." });
    }
  } catch (error) {
    res.status(500).send({ message: "Error deleting mapping.", error: error.message });
  }
};

