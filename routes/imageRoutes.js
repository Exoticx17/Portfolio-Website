const express = require('express')
const imageController = require('../controllers/imageController')
const multer = require('multer');

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });


const router = express.Router()

router.post('/', upload.single('file'), imageController.imagePost)
router.get('/:id', imageController.imageGetOne)
router.put('/:id', upload.single('file'), imageController.imageUpdate);
router.delete('/:id', imageController.imageDelete)


module.exports = router;