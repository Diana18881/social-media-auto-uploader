import type { UploadResponse, UploadStatus as Status } from '../types/upload'

type UploadStatusProps = {
  status: Status
  errorMessage: string
  result: UploadResponse | null
}

export function UploadStatus({
  status,
  errorMessage,
  result,
}: UploadStatusProps) {
  if (status === 'idle') {
    return (
      <aside className="status-panel neutral">
        <span>Waiting for media</span>
        <p>Select a file, add a caption, choose platforms, then prepare upload.</p>
      </aside>
    )
  }

  if (status === 'preparing') {
    return (
      <aside className="status-panel working">
        <span>Preparing upload</span>
        <p>Sending multipart form data to the Express backend.</p>
      </aside>
    )
  }

  if (status === 'error') {
    return (
      <aside className="status-panel error">
        <span>Upload failed</span>
        <p>{errorMessage}</p>
      </aside>
    )
  }

  return (
    <aside className="status-panel success">
      <span>{result?.upload.status ?? 'Ready'}</span>
      <p>{result?.message}</p>
      {result && (
        <dl>
          <div>
            <dt>Saved file</dt>
            <dd>{result.file.savedAs}</dd>
          </div>
          <div>
            <dt>Platforms</dt>
            <dd>{result.upload.platforms.join(', ')}</dd>
          </div>
          <div>
            <dt>Mode</dt>
            <dd>{result.upload.simulated ? 'Simulated social upload' : 'Live'}</dd>
          </div>
        </dl>
      )}
    </aside>
  )
}
