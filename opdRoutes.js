const express = require('express');
const router = express.Router();
const opdController = require('../controllers/opdController');

// Get live OPD doctors / filter by day or department
router.get('/', opdController.getTodayOPD);


module.exports = router;


