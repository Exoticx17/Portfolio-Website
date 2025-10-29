const express = require('express');
const router = express.Router();
const skillsController = require('../controllers/skillsController');

// 🌍 Website Routes
router.post('/', skillsController.createSkill);
router.get('/', skillsController.getAllSkills);
router.get('/:id', skillsController.getSkillsById);
router.put('/:id', skillsController.updateSkill);
router.delete('/:id', skillsController.deleteSkill);

module.exports = router;