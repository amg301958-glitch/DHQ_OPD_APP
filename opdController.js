// Import Database Model
const Doctor = require('../models/OPD');

// GET: Fetch active OPD doctors for today or a selected day
exports.getTodayOPD = async (req, res) => {
    try {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const currentSystemDay = days[new Date().getDay()];

        // Check if user selected a specific day from dropdown, otherwise use today
        const targetDay = (req.query.day && req.query.day !== 'Today') 
            ? req.query.day 
            : currentSystemDay;

        // Query MongoDB for doctors scheduled on the target day
        const rosterDoctors = await Doctor.find({ opdDays: targetDay });

        res.status(200).json({ 
            day: targetDay, 
            doctors: rosterDoctors 
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
