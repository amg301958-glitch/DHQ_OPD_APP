// import  Required   module
const express = require("express");
const cors = require("cors");
const  mongoose = require("mongoose");
require ("dotenv").config();

// import  Custom  Configuration  Importers
const connectDB = require("./config/db");
// import  Routing  Layer  Importers
const adminRoutes = require("./routes/adminRoutes");
const doctorRoutes = require("./routes/opdRoutes");




// Initialize  Express  Process  Node
const app = express();
// Trigger  Database  Drivers  Connection  Sequence
connectDB();
//  Middlewares 
app.use(cors());
app.use(express.json());
/// Endpoint Router Mappings
app.use("/api/dhq-opd", require("./routes/opdRoutes")); // Handles live patient view & daily chart filter
app.use("/api/admin", require("./routes/adminRoutes"));   // Handles admin authentication login & form post updates

//Base  Diagnostic  Endpoints  Verification  Logs

app.get("/", (req, res) => {
    res.status(200).send("DHQ OPD API Engine Active and Online! 🚀");
});
//Runtime  Server  Boot  Settings
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`[SYSTEM SUCCESS] Backend operational on runtime network port: ${PORT}`);
});