import type { AuditScores } from "../types/audit"

export const analyzeWebsite = async (url: string): Promise<AuditScores> => {
  const response = await fetch(`https://website-audit-tool-yygx.onrender.com/analyze?url=${url}`)
  const data = await response.json()


  
  if (data.error) {
    throw new Error(data.error.message || "API Error")
  }

  if (!data.lighthouseResult?.categories) {
    throw new Error("Unexpected API response")
  }

  const categories = data.lighthouseResult?.categories ?? {}
//   const audits = data.lighthouseResult?.audits ?? {}

  return {
    performance: (categories.performance?.score || 0) * 100,
    seo: (categories.seo?.score || 0) * 100,
    accessibility: (categories.accessibility?.score || 0) * 100,
    bestPractices: (categories["best-practices"]?.score || 0) * 100,
  }
}

