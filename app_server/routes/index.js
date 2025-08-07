const express = require('express');
const router = express.Router();
const ctrlMain = require('../controllers/main');;
const ctrlLocations = require('../controllers/locations');
const ctrlOthers = require('../controllers/others');

router.get('/', ctrlMain.index);       // Homepage
router.get('/about', ctrlMain.about);  // ✅ Make sure this is here
router.get('/get', ctrlMain.get); 
router.get('/locations', ctrlMain.locations); 
router.get('/others', ctrlMain.others); 

module.exports = router;
