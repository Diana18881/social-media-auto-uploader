export type Platform = 'Instagram' | 'TikTok' | 'YouTube' | 'Facebook'

export type UploadStatus = 'idle' | 'preparing' | 'success' | 'error'

export type UploadResponse = {
  message: string
  file: {
    originalName: string
    savedAs: string
    size: number
    mimetype: string
    url: string
  }
  upload: {
    caption: string
    platforms: Platform[]
    simulated: boolean
    status: string
  }
}
