const {User} = require("../models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

require("dotenv").config();

const { SECRET_KEY } = process.env;

exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .send({ message: "Name, email, and password are required." });
    }

    const hashedpwd = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedpwd,
    });

    res.status(201).send({ message: "User registered successfully!", user });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      message: "An error occurred during registration.",
      error: error.message,
    });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .send({ message: "Email and password are required." });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).send({ message: "User not found." });
    }

    const isValidPass = await bcrypt.compare(password, user.password);
    if (!isValidPass) {
      return res.status(401).send({ message: "Invalid password." });
    }

    const userObj = {
      id: user.id,
      email: user.email,
    };
    const token = jwt.sign(userObj, SECRET_KEY, { expiresIn: "1h" });
    res.status(200).send({ message: "Login successful!", token: token });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      message: "An error occurred during login.",
      error: error.message,
    });
  }
};


