const express = require('express')
const { uploadMiddleware } = require('../config/upload')
const { uploadMedia } = require('../controllers/uploadController')

const router = express.Router()

router.post('/upload', uploadMiddleware.single('media'), uploadMedia)

module.exports = router
