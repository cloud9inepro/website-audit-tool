import type { AuditScores } from "../types/audit"
import ScoreCard from "./ScoreCard"

interface Props {
  scores?: AuditScores
  loading?: boolean
}

const ResultsDashboard = ({ scores, loading = false }: Props) => {
  if (!scores) return null // prevents rendering if scores are not ready

  return (
    <div className="mt-10 grid grid-cols-2 gap-6">
      <ScoreCard label="Performance" score={scores.performance ?? 0} loading={loading} />
      <ScoreCard label="SEO" score={scores.seo ?? 0} loading={loading} />
      <ScoreCard label="Accessibility" score={scores.accessibility ?? 0} loading={loading} />
      <ScoreCard label="Best Practices" score={scores.bestPractices ?? 0} loading={loading} />
    </div>
  )
}

export default ResultsDashboard
