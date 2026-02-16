import express from "express"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

const app = express()
app.use(cors())

const defaultResponse = {
  lighthouseResult: {
    categories: {
      performance:       { score: 0 },
      accessibility:     { score: 0 },
      "best-practices":  { score: 0 },
      seo:               { score: 0 }, // ✅ SEO belongs in categories
    },
    audits: {},
  },
}
app.get("/analyze", async (req, res) => {
  const { url } = req.query
  if (!url || typeof url !== "string") {
    return res.status(400).json({ error: "Valid URL required" })
  }

  try {
    const params = new URLSearchParams({
      url: url,
      key: process.env.API_KEY!,
      strategy: "mobile",
    })
    params.append("category", "performance")
    params.append("category", "accessibility")
    params.append("category", "best-practices")
    params.append("category", "pwa")
    params.append("category", "seo")

    const response = await fetch(
      `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${params}`
    )
    const data = await response.json()

    if (data.error) {
      console.error("PageSpeed API error:", data.error.message)
      return res.status(400).json({ error: data.error.message, ...defaultResponse })
    }

    const categories = data.lighthouseResult?.categories
    console.log("SEO VALUE:", categories?.seo)
console.log("ALL KEYS:", Object.keys(categories || {})) // remove when confirmed working

    if (!categories) return res.json(defaultResponse)

    const normalized = {
      lighthouseResult: {
        categories: {
          performance:      { score: categories.performance?.score      ?? 0 },
          accessibility:    { score: categories.accessibility?.score    ?? 0 },
          "best-practices": { score: categories["best-practices"]?.score ?? 0 },
          seo:              { score: categories.seo?.score              ?? 0 },
        },
        audits: data.lighthouseResult?.audits || {},
      },
    }

    res.json(normalized)
  } catch (err) {
    console.error("Server error:", err)
    res.status(500).json({ error: "Failed to fetch data.", ...defaultResponse })
  }
})

app.listen(5000, () => console.log("Server running on port 5000"))