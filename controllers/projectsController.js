const pool = require('../db');

// Create a new project entry
const createProject = async (req, res) => {
    const { title, topic, description, linkToFile, imageID } = req.body;
    try {
        const result = await pool.query(
            "INSERT INTO projects (title, topic, description, linkToFile, imageID) VALUES ($1, $2, $3, $4, $5) RETURNING *",
            [title, topic, description, linkToFile, imageID]
        );
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

// Get all projects
const getAllProjects = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM projects ORDER BY RANDOM() LIMIT 10");
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

// Get a single project by ID
const getProjectsById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query("SELECT * FROM projects WHERE id = $1", [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: "Project not found" });
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

// Update a project
const updateProject = async (req, res) => {
    const { id } = req.params;
    const { title, topic, description, linkToFile, imageID } = req.body;
    try {
        const result = await pool.query(
            "UPDATE projects SET title = $1, topic = $2, description = $3, linkToFile = $4, imageID = $5 WHERE id = $6 RETURNING *",
            [title, topic, description, linkToFile, imageID, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: "Project not found" });
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

// Delete a project
const deleteProject = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query("DELETE FROM projects WHERE id = $1 RETURNING *", [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: "Skill not found" });
        res.json({ message: "Project deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

module.exports = {
    createProject,
    getAllProjects,
    getProjectsById,
    updateProject,
    deleteProject
}