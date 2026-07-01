import { UploadForm } from './components/UploadForm'
import './App.css'

function App() {
  return (
    <main className="app-shell">
      <section className="hero-section">
        <div>
          <p className="eyebrow">MVP automation dashboard</p>
          <h1>Social Media Auto Uploader</h1>
          <p className="hero-copy">
            Upload an image or video once, choose the social platforms, and
            prepare a simulated publishing workflow while OAuth integrations are
            still outside the first version.
          </p>
        </div>
      </section>

      <UploadForm />
    </main>
  )
}

export default App
