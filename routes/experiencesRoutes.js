const express = require('express');
const router = express.Router();
const experiencesController = require('../controllers/experiencesController');

// 🌍 Website Routes
router.post('/', experiencesController.createExperience);
router.get('/', experiencesController.getAllExperience);
router.get('/:id', experiencesController.getExperienceById);
router.put('/:id', experiencesController.updateExperience);
router.delete('/:id', experiencesController.deleteExperience);

module.exports = router;