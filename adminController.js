// Import Database Models
const Admin = require('../models/Admin');
const OPD = require('../models/OPD');

// POST: Admin Login
exports.loginAdmin = async (req, res) => {
    try {
        const { username, password } = req.body;
        const admin = await Admin.findOne({ username, password });

        if (!admin) {
            return res.status(401).json({ success: false, message: "Invalid username or password!" });
        }

        res.status(200).json({ 
            success: true, 
            message: "Login successful!", 
            admin: { id: admin._id, username: admin.username } 
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// POST: Add a New Doctor to OPD Registry
exports.addDoctor = async (req, res) => {
    try {
        const { doctorName, specialization, roomNumber, opdDays, status } = req.body;
        const newDoctor = await OPD.create({
            doctorName,
            specialization,
            roomNumber,
            opdDays,
            status: status || 'Available'
        });

        res.status(201).json({ 
            success: true, 
            message: "Doctor added successfully!", 
            doctor: newDoctor 
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// GET: Fetch All Registered Doctors for Admin Panel
exports.getAllDoctors = async (req, res) => {
    try {
        const doctors = await OPD.find({});
        res.status(200).json(doctors);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// PUT: Update Doctor Daily Status (e.g., Available, On Leave)
exports.updateDoctorStatus = async (req, res) => {
    try {
        const { status } = req.body;
        await OPD.findByIdAndUpdate(req.params.id, { status });
        res.status(200).json({ success: true, message: "Status updated!" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// DELETE: Remove a Doctor from Registry
exports.deleteDoctor = async (req, res) => {
    try {
        await OPD.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: "OPD deleted!" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
