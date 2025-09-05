const { Patient } = require("../models");

exports.addPatient = async (req, res) => {
  try {
    const { name, dateOfBirth, gender } = req.body;

    if (!name || !dateOfBirth || !gender) {
      return res.status(400).send({ message: "All fields are required." });
    }

    const patient = await Patient.create({
      name,
      dateOfBirth,
      gender,
      created_by: req.userId,
    });

    res.status(201).send(patient);
  } catch (error) {
    res
      .status(500)
      .send({ message: "Something went wrong", error: error.message });
  }
};

exports.getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll({
      where: { created_by: req.userId },
    });
    res.status(200).send(patients);
  } catch (error) {
    res
      .status(500)
      .send({ message: "Error retrieving patients.", error: error.message });
  }
};

exports.getPatientDetail = async (req, res) => {
  try {
    const patient = await Patient.findOne({
      where: {
        id: req.params.id,
        created_by: req.userId,
      },
    });

    if (!patient) {
      return res.status(404).send({ message: "Patient not found " });
    }
    res.status(200).send(patient);
  } catch (error) {
    res
      .status(500)
      .send({ message: "Error retrieving patient.", error: error.message });
  }
};

exports.updatePatient = async (req, res) => {
  try {
    const id = req.params.id;
    const body = req.body;
    const [updated] = await Patient.update(body, {
      where: {
        id: id,
        created_by: req.userId
      },
    });

    if (updated) {
      res.status(200).send({ message: "Patient updated successfully." });
    } else {
      res.status(404).send({ message: "Patient not found" });
    }
  } catch (error) {
    res
      .status(500)
      .send({ message: "Error updating patient.", error: error.message });
  }
};


exports.deletePatient = async (req, res) => {
  try {
    const deleted = await Patient.destroy({
      where: {
        id: req.params.id,
        created_by: req.userId 
      }
    });

    if (deleted) {
      res.status(200).send({ message: "Patient deleted successfully." });
    } else {
      res.status(404).send({ message: "Patient not found " });
    }
  } catch (error) {
    res.status(500).send({ message: "Error deleting patient.", error: error.message });
  }
};