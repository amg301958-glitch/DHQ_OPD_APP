// Import Required Modules
const mongoose = require('mongoose');

// Define Admin User Schema
const AdminSchema = new mongoose.Schema({
    username: { 
        type: String, 
        required: true, 
        unique: true 
    },
    password: { 
        type: String, 
        required: true 
    }
}, { timestamps: true });

// Export Admin Model
module.exports = mongoose.model('Admin', AdminSchema);
