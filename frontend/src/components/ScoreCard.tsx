import { useState, useEffect } from "react"
import { CircularProgressbar, buildStyles } from "react-circular-progressbar"
import "react-circular-progressbar/dist/styles.css"

interface Props {
  label: string
  score?: number  // make optional
  loading?: boolean
}

const ScoreCard = ({ label, score = 0, loading = false }: Props) => {
  const [animatedScore, setAnimatedScore] = useState(0)

  useEffect(() => {
    if (!loading) {
    //   setAnimatedScore(0) // reset before animating
      const timeout = setTimeout(() => setAnimatedScore(score), 100)
      return () => clearTimeout(timeout)
    }
  }, [score, loading])

  const getColor = () => {
    if (score >= 90) return "#0CCE6B"
    if (score >= 50) return "#FFA400"
    return "#FF4E42"
  }

  return (
    <div style={{ width: 150, textAlign: "center" }}>
      <h3>{label}</h3>
      <CircularProgressbar
        value={animatedScore}
        text={`${Math.round(animatedScore)}`}
        styles={buildStyles({
          pathColor: getColor(),
          textColor: getColor(),
          trailColor: "#eee",
          pathTransitionDuration: 2.5,
        })}
      />
    </div>
  )
}

export default ScoreCard
