import { type FormEvent, useState } from 'react'
import { prepareUpload } from '../services/uploadApi'
import type { Platform, UploadResponse, UploadStatus } from '../types/upload'
import { PlatformSelector } from './PlatformSelector'
import { UploadStatus as UploadStatusCard } from './UploadStatus'

const acceptedTypes = 'image/*,video/*'

export function UploadForm() {
  const [file, setFile] = useState<File | null>(null)
  const [caption, setCaption] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([
    'Instagram',
  ])
  const [status, setStatus] = useState<UploadStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [result, setResult] = useState<UploadResponse | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!file) {
      setStatus('error')
      setErrorMessage('Please choose an image or video file.')
      return
    }

    if (selectedPlatforms.length === 0) {
      setStatus('error')
      setErrorMessage('Please select at least one social platform.')
      return
    }

    setStatus('preparing')
    setErrorMessage('')
    setResult(null)

    try {
      const response = await prepareUpload({
        file,
        caption,
        platforms: selectedPlatforms,
      })
      setResult(response)
      setStatus('success')
    } catch (error) {
      setStatus('error')
      const message = error instanceof Error ? error.message : ''

      setErrorMessage(
        message === 'Load failed' || message === 'Failed to fetch'
          ? 'Cannot reach backend. Check that http://localhost:4000/health returns {"status":"ok"}, then try again.'
          : message || 'Unexpected upload error.',
      )
    }
  }

  return (
    <div className="upload-workspace">
      <form className="upload-form" onSubmit={handleSubmit}>
        <label className="file-drop">
          <span>Upload image or video</span>
          <strong>{file ? file.name : 'Choose media file'}</strong>
          <small>Images and videos are accepted for this MVP.</small>
          <input
            type="file"
            accept={acceptedTypes}
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          />
        </label>

        <label className="field-group">
          Caption
          <textarea
            value={caption}
            onChange={(event) => setCaption(event.target.value)}
            placeholder="Write a caption that will be sent with this upload."
            rows={6}
          />
        </label>

        <div className="field-group">
          <span>Platforms</span>
          <PlatformSelector
            selectedPlatforms={selectedPlatforms}
            onChange={setSelectedPlatforms}
          />
        </div>

        <button className="prepare-button" type="submit" disabled={status === 'preparing'}>
          {status === 'preparing' ? 'Preparing...' : 'Prepare Upload'}
        </button>
      </form>

      <UploadStatusCard
        status={status}
        errorMessage={errorMessage}
        result={result}
      />
    </div>
  )
}
