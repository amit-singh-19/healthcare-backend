const express = require("express");
const userRoutes = require("./routes/userRoute");
const patientRoutes = require("./routes/patientRoute");
const doctorRoutes = require("./routes/doctorRoute");
const mappingRoutes = require("./routes/mappingRoute");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use("/api/auth", userRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/mappings", mappingRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
