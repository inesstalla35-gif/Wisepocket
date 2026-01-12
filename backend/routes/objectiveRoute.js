// routes/objectiveRoutes.js
const express = require('express');
const { createObjective, getObjectives } = require('../controllers/objectiveController');
const protect = require("../middleware/authMiddleware");

const router = express.Router();
router.post('/',  protect,createObjective);
router.get('/', getObjectives);

module.exports = router;