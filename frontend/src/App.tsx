import { useState } from "react"
import UrlForm from "./components/UrlForm"
import ResultsDashboard from "./components/ResultsDashboard"
import { analyzeWebsite } from "./services/api"
import type { AuditScores } from "./types/audit"

function App() {
  const [scores, setScores] = useState<AuditScores | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async (url: string) => {
    setLoading(true)
    setError(null)
    setScores(null) // reset scores while analyzing new URL

    try {
      const result = await analyzeWebsite(url)

      // optional: small delay so spinner is visible
      await new Promise(resolve => setTimeout(resolve, 800))

      setScores(result)
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError("An unknown error occurred")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col justify-center items-center text-center h-screen px-4">
      <h1 className="text-3xl font-bold mb-6">Website Audit Tool</h1>

      {/* UrlForm receives loading to disable button */}
      <UrlForm onAnalyze={handleAnalyze} loading={loading} />

      {/* Loading spinner */}
      {loading && (
        <div className="spinner mt-6">
          Analyzing...
        </div>
      )}

      {/* Show results only when scores exist and not loading */}
      {!loading && scores && (<ResultsDashboard scores={scores} loading={loading} />)}

      {/* Show error */}
      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
    </div>
  )
}

export default App
