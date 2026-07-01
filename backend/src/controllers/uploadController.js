const { createUploadResponse } = require('../services/uploadService')

function uploadMedia(request, response, next) {
  try {
    if (!request.file) {
      response.status(400).json({ message: 'Media file is required.' })
      return
    }

    const payload = createUploadResponse({
      file: request.file,
      caption: request.body.caption,
      rawPlatforms: request.body.platforms,
    })

    response.status(201).json(payload)
  } catch (error) {
    next(error)
  }
}

module.exports = {
  uploadMedia,
}
