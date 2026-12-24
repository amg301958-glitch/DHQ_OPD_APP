// Import Required Modules
const mongoose = require('mongoose');

// Define Doctor OPD Schema
const DoctorSchema = new mongoose.Schema({
    doctorName: { 
        type: String, 
        required: true 
    },
    specialization: { 
        type: String, 
        required: true 
    },
    roomNumber: { 
        type: String, 
        required: true 
    },
    opdDays: [{ 
        type: String,
        required: true 
    }],
    status: { 
        type: String, 
        default: 'Available', 
        enum: ['Available', 'On Leave', 'Emergency Duty', 'OT Day', 'No OPD Today']

    }
}, { timestamps: true });

// Export Doctor Model
module.exports = mongoose.model('Doctor', DoctorSchema);


