const express = require('express');
const router = express.Router();
const projectsController = require('../controllers/projectsController');

// 🌍 Website Routes
router.post('/', projectsController.createProject);
router.get('/', projectsController.getAllProjects);
router.get('/:id', projectsController.getProjectsById);
router.put('/:id', projectsController.updateProject);
router.delete('/:id', projectsController.deleteProject);

module.exports = router;