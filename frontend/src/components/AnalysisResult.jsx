function AnalysisResult({ result }) {
  return (
    <div className="analysis-result">
      <h2>Analysis Results</h2>
      <p>Demo report — not a real resume analysis</p>

      <div className="score-circle">
        <strong>{result.score}%</strong>
        <span>Skill Match</span>
      </div>

      <div className="skills-section">
        <h3>Matching Skills</h3>

        <div className="skills-list">
          {result.matchedSkills.map((skill) => (
            <span key={skill} className="skill matched">
              {skill}
            </span>
          ))}
        </div>

        <h3>Missing Skills</h3>

        <div className="skills-list">
          {result.missingSkills.map((skill) => (
            <span key={skill} className="skill missing">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="recommendations">
        <h3>Recommendations</h3>
        <p>{result.recommendations}</p>
      </div>
    </div>
  )
}

export default AnalysisResult