import type { Platform, UploadResponse } from '../types/upload'

const API_URL = import.meta.env.VITE_API_URL ?? '/api'

type PrepareUploadInput = {
  file: File
  caption: string
  platforms: Platform[]
}

export async function prepareUpload({
  file,
  caption,
  platforms,
}: PrepareUploadInput): Promise<UploadResponse> {
  const formData = new FormData()
  formData.append('media', file)
  formData.append('caption', caption)
  formData.append('platforms', JSON.stringify(platforms))

  const response = await fetch(`${API_URL}/upload`, {
    method: 'POST',
    body: formData,
  })

  const payload = (await response.json()) as UploadResponse | { message: string }

  if (!response.ok) {
    throw new Error(payload.message)
  }

  return payload as UploadResponse
}
