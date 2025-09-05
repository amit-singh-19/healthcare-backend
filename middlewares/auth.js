const jwt = require("jsonwebtoken");
require("dotenv").config();

const { SECRET_KEY } = process.env;

const authenticate = (req, res, next) => {
  try {
    let authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(403).send({ message: "No token provided!" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, SECRET_KEY);

    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.json({ message: "Invalid Token" });
  }
};

module.exports = {
  authenticate
};