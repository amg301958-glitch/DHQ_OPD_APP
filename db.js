// Import Required Modules
const mongoose = require('mongoose');
const Doctor = require('../models/OPD');
const Admin = require('../models/Admin');

// Seed Real DHQ D.I. Khan Data (Full Week: Monday - Saturday) & Default Admin
const seedDatabase = async () => {
    try {
        // 1. Create Default Admin if none exists
        const adminCount = await Admin.countDocuments();
        if (adminCount === 0) {
            await Admin.create({ username: 'admin', password: 'dhq123' });
            console.log('[SEED SUCCESS] Default Admin Created -> User: admin | Pass: dhq123');
        }

        // 2. Insert Complete 6-Day Real DHQ Hospital D.I. Khan OPD List if empty
        const docCount = await Doctor.countDocuments();
        if (docCount === 0) {
            const realDHQList = [
                // --- MEDICAL SPECIALIST ---
                { doctorName: "Dr. Saeed Anwar Masood", specialization: "Medical Specialist", roomNumber: "OPD Room 01", opdDays: ["Monday", "Saturday"], status: "Available" },
                { doctorName: "Dr. Hanifullah Marwat", specialization: "Medical Specialist", roomNumber: "OPD Room 01", opdDays: ["Monday", "Friday"], status: "Available" },
                { doctorName: "Dr. Munir Ahmad Marwat", specialization: "Medical Specialist", roomNumber: "OPD Room 01", opdDays: ["Tuesday", "Thursday"], status: "Available" },
                { doctorName: "Dr. Nisar", specialization: "Medical Specialist", roomNumber: "OPD Room 01", opdDays: ["Wednesday"], status: "Available" },
                { doctorName: "Dr. Imran Marwat", specialization: "Medical Specialist", roomNumber: "OPD Room 01", opdDays: ["Wednesday"], status: "Available" },
                { doctorName: "Dr. Malik Zubair", specialization: "Medical Specialist", roomNumber: "OPD Room 01", opdDays: ["Thursday", "Saturday"], status: "Available" },
                { doctorName: "Dr. Imranullah Gandapur", specialization: "Medical Specialist", roomNumber: "OPD Room 01", opdDays: ["Friday"], status: "Available" },

                // --- SURGICAL SPECIALIST ---
                { doctorName: "Dr. Arshad Ali", specialization: "Surgical Specialist", roomNumber: "OPD Room 02", opdDays: ["Monday", "Tuesday", "Friday"], status: "Available" },
                { doctorName: "Dr. Sidra", specialization: "Surgical Specialist", roomNumber: "OPD Room 02", opdDays: ["Monday"], status: "Available" },
                { doctorName: "Dr. Sohail Gandapur", specialization: "Surgical Specialist", roomNumber: "OPD Room 02", opdDays: ["Tuesday"], status: "Available" },
                { doctorName: "Dr. Humayun", specialization: "Surgical Specialist", roomNumber: "OPD Room 02", opdDays: ["Wednesday", "Saturday"], status: "Available" },
                { doctorName: "Dr. Aftab Alam Burki", specialization: "Surgical Specialist", roomNumber: "OPD Room 02", opdDays: ["Thursday"], status: "Available" },
                { doctorName: "Dr. Mast Ali Khan", specialization: "Surgical Specialist", roomNumber: "OPD Room 02", opdDays: ["Friday"], status: "Available" },

                // --- ORTHOPEDIC SPECIALIST ---
                { doctorName: "Dr. Muhammad Ali Shah", specialization: "Orthopedic Specialist", roomNumber: "OPD Room 03", opdDays: ["Monday"], status: "Available" },
                { doctorName: "Dr. Yousaf Gul", specialization: "Orthopedic Specialist", roomNumber: "OPD Room 03", opdDays: ["Monday"], status: "Available" },
                { doctorName: "Dr. Muhammad Irfan Aziz", specialization: "Orthopedic Specialist", roomNumber: "OPD Room 03", opdDays: ["Monday", "Friday"], status: "Available" },
                { doctorName: "Orthopedic Team", specialization: "Orthopedic Specialist", roomNumber: "Operation Theater", opdDays: ["Tuesday", "Saturday"], status: "OT Day" },
                { doctorName: "Dr. Asghar", specialization: "Orthopedic Specialist", roomNumber: "OPD Room 03", opdDays: ["Wednesday"], status: "Available" },
                { doctorName: "Dr. Inam Burki", specialization: "Orthopedic Specialist", roomNumber: "OPD Room 03", opdDays: ["Wednesday", "Thursday"], status: "Available" },
                { doctorName: "Dr. Shafiq", specialization: "Orthopedic Specialist", roomNumber: "OPD Room 03", opdDays: ["Wednesday"], status: "Available" },

                // --- SKIN SPECIALIST ---
                { doctorName: "Dr. Misbah Munir", specialization: "Skin Specialist", roomNumber: "OPD Room 04", opdDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], status: "Available" },
                { doctorName: "Dr. Muhammad Riaz Wazir", specialization: "Skin Specialist", roomNumber: "OPD Room 04", opdDays: ["Monday", "Thursday", "Friday", "Saturday"], status: "Available" },
                { doctorName: "Dr. Usman Marwat", specialization: "Skin Specialist", roomNumber: "OPD Room 04", opdDays: ["Monday", "Tuesday", "Wednesday", "Saturday"], status: "Available" },
                { doctorName: "Dr. Rabia Nasir", specialization: "Skin Specialist", roomNumber: "OPD Room 04", opdDays: ["Monday", "Wednesday", "Thursday", "Saturday"], status: "Available" },
                { doctorName: "Dr. Hafiz Awais Iqbal", specialization: "Skin Specialist", roomNumber: "OPD Room 04", opdDays: ["Thursday", "Friday"], status: "Available" },
                { doctorName: "Dr. Shawana Saad", specialization: "Skin Specialist", roomNumber: "OPD Room 04", opdDays: ["Thursday", "Friday", "Saturday"], status: "Available" },

                // --- EYE SPECIALIST ---
                { doctorName: "Dr. Muhammad Kamran", specialization: "Eye Specialist", roomNumber: "OPD Room 05", opdDays: ["Monday", "Wednesday"], status: "Available" },
                { doctorName: "Dr. Abdullah", specialization: "Eye Specialist", roomNumber: "OPD Room 05", opdDays: ["Monday", "Wednesday"], status: "Available" },
                { doctorName: "Dr. Muhammad Ayub", specialization: "Eye Specialist", roomNumber: "OPD Room 05", opdDays: ["Tuesday", "Thursday"], status: "Available" },
                { doctorName: "Dr. Muhammad Irfan", specialization: "Eye Specialist", roomNumber: "OPD Room 05", opdDays: ["Tuesday", "Thursday"], status: "Available" },
                { doctorName: "Dr. Hameed", specialization: "Eye Specialist", roomNumber: "OPD Room 05", opdDays: ["Friday", "Saturday"], status: "Available" },

                // --- NEURO SPECIALIST ---
                { doctorName: "Neuro Department", specialization: "Neuro", roomNumber: "N/A", opdDays: ["Monday", "Friday"], status: "No OPD Today" },
                { doctorName: "Dr. Shahid Nawaz Khattak", specialization: "Neuro", roomNumber: "OPD Room 07", opdDays: ["Tuesday"], status: "Available" },
                { doctorName: "Dr. Muhammad Saqib", specialization: "Neuro", roomNumber: "OPD Room 07", opdDays: ["Tuesday"], status: "Available" },
                { doctorName: "Neuro Team", specialization: "Neuro", roomNumber: "Operation Theater", opdDays: ["Wednesday"], status: "OT Day" },
                { doctorName: "Dr. Raza Man", specialization: "Neuro", roomNumber: "OPD Room 07", opdDays: ["Thursday"], status: "Available" },
                { doctorName: "Dr. Nafees Gandapur", specialization: "Neuro", roomNumber: "OPD Room 07", opdDays: ["Thursday"], status: "Available" },
                { doctorName: "Dr. Khalid Mahmood", specialization: "Neuro", roomNumber: "OPD Room 07", opdDays: ["Saturday"], status: "Available" },
                { doctorName: "Dr. Pir Tufail", specialization: "Neuro", roomNumber: "OPD Room 07", opdDays: ["Saturday"], status: "Available" },

                // --- UROLOGY & NEPHROLOGY ---
                { doctorName: "Dr. Muhammad Kamran (Urology)", specialization: "Urology", roomNumber: "OPD Room 08", opdDays: ["Monday"], status: "Available" },
                { doctorName: "Dr. Abdullah (Urology)", specialization: "Urology", roomNumber: "OPD Room 08", opdDays: ["Monday"], status: "Available" },
                { doctorName: "Dr. Ghazi Khan", specialization: "Urology", roomNumber: "OPD Room 08", opdDays: ["Tuesday", "Saturday"], status: "Available" },
                { doctorName: "Dr. Muhammad Sarwan Swag", specialization: "Urology", roomNumber: "OPD Room 08", opdDays: ["Wednesday", "Thursday"], status: "Available" },
                { doctorName: "Dr. Kamran Ullah (Nephrology)", specialization: "Nephrology", roomNumber: "OPD Room 08", opdDays: ["Friday"], status: "Available" }
            ];

            await Doctor.insertMany(realDHQList);
            console.log('[SEED SUCCESS] DHQ Hospital D.I. Khan OPD List Seeded!');
        }
    } catch (error) {
        console.error('[SEED ERROR]', error.message);
    }
};

// Connect to MongoDB & Run Seeder
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        await seedDatabase();
    } catch (error) {
        console.error(`MongoDB Connection Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
