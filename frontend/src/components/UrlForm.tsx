import { useState } from "react"

interface Props {
  onAnalyze: (url: string) => void
  loading: boolean
}

const UrlForm = ({ onAnalyze, loading }: Props) => {
  const [url, setUrl] = useState("")

  const handleBlur = () => {
    if (url && !/^https?:/.test(url)) {
      setUrl("https://" + url)
    } else{
      setUrl(url)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim()) return

    const finalUrl = /^https?:/.test(url) ? url : "https://" + url
    // setUrl(finalUrl) // ensure URL is updated before analysis
    onAnalyze(finalUrl)

    // console.log("Submitted URL:", finalUrl) // for debugging
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 mr-5"
        type="text"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        onBlur={handleBlur}
      />
      <button
        type="submit"
        disabled={loading}
        className={`cursor-pointer text-white px-4 py-1 rounded shadow-md transition-all duration-100
          ${loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-indigo-500 hover:bg-blue-600 active:bg-blue-700 active:shadow-inner active:translate-y-0.5 active:translate-x-0.5"
          }
        `}
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>
    </form>
  )
}

export default UrlForm