const path = require('path')
const multer = require('multer')

const uploadsDir = path.join(__dirname, '..', '..', 'uploads')

const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (_request, file, callback) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '-')
    const uniqueName = `${Date.now()}-${safeName}`

    callback(null, uniqueName)
  },
})

const fileFilter = (_request, file, callback) => {
  const isMedia =
    file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')

  if (!isMedia) {
    callback(new Error('Only image and video files are supported.'))
    return
  }

  callback(null, true)
}

const uploadMiddleware = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 100 * 1024 * 1024,
  },
})

module.exports = {
  uploadMiddleware,
  uploadsDir,
}
