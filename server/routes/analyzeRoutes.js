const express = require('express');
const router = express.Router();
const multer = require('multer');

const storage = multer.memoryStorage();
const upload = multer({ storage });

const { analyzeResume } = require('../controllers/analyzeController');

router.post('/analyze', upload.single('resume'), analyzeResume);

module.exports = router;