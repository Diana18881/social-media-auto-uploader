const supportedPlatforms = new Set([
  'Instagram',
  'TikTok',
  'YouTube',
  'Facebook',
])

function parsePlatforms(rawPlatforms) {
  if (!rawPlatforms) {
    return []
  }

  try {
    const platforms = JSON.parse(rawPlatforms)

    if (!Array.isArray(platforms)) {
      return []
    }

    return platforms.filter((platform) => supportedPlatforms.has(platform))
  } catch {
    return []
  }
}

function createUploadResponse({ file, caption, rawPlatforms }) {
  const platforms = parsePlatforms(rawPlatforms)

  if (platforms.length === 0) {
    const error = new Error('Select at least one supported platform.')
    error.statusCode = 400
    throw error
  }

  return {
    message:
      'Upload prepared successfully. Social media publishing is simulated in this MVP because platform APIs require OAuth.',
    file: {
      originalName: file.originalname,
      savedAs: file.filename,
      size: file.size,
      mimetype: file.mimetype,
      url: `/uploads/${file.filename}`,
    },
    upload: {
      caption: caption ?? '',
      platforms,
      simulated: true,
      status: 'Ready to publish',
    },
  }
}

module.exports = {
  createUploadResponse,
}
