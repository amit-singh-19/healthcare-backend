const { Doctor } = require('../models');

exports.addDoctor = async (req, res) => {
  try {
    const { name, specialty } = req.body;
    if (!name || !specialty) {
      return res.status(400).send({ message: "Name and specialty are required." });
    }
    const doctor = await Doctor.create({ name, specialty });
    res.status(201).send(doctor);
  } catch (error) {
    res.status(500).send({ message: "Something went wrong", error: error.message });
  }
};

exports.getAllDoctor = async (req, res) => {
  try {
    const doctors = await Doctor.findAll();
    res.status(200).send(doctors);
  } catch (error) {
    res.status(500).send({ message: "Error retrieving doctors.", error: error.message });
  }
};

exports.getDoctorDetail = async (req, res) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id);
    if (!doctor) {
      return res.status(404).send({ message: "Doctor not found." });
    }
    res.status(200).send(doctor);
  } catch (error) {
    res.status(500).send({ message: "Error retrieving doctor.", error: error.message });
  }
};

exports.updateDoctor = async (req, res) => {
  try {
    const body = req.body;
    const [updated] = await Doctor.update(body, {
      where: { id: req.params.id }
    });
    if (updated) {
      res.status(200).send({ message: "Doctor updated successfully." });
    } else {
      res.status(404).send({ message: "Doctor not found." });
    }
  } catch (error) {
    res.status(500).send({ message: "Error updating doctor.", error: error.message });
  }
};

exports.deleteDoctor = async (req, res) => {
  try {
    const deleted = await Doctor.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      res.status(200).send({ message: "Doctor deleted successfully." });
    } else {
      res.status(404).send({ message: "Doctor not found." });
    }
  } catch (error) {
    res.status(500).send({ message: "Error deleting doctor.", error: error.message });
  }
};