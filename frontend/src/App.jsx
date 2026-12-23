import ResumeAnalyzer from './components/ResumeAnalyzer'
import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2>SkillMatch AI</h2>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#analyzer">Analyzer</a>
        </div>
      </nav>

      <main className="hero">
        <span className="tag">
          AI-Powered Resume Analyzer
        </span>

        <h1>
          Your skills.
          <br />
          Your next opportunity.
        </h1>

        <p>
          Analyze your resume, discover missing skills,
          and find out how well you match your dream job.
        </p>

        <a className="primary-button" href="#analyzer">
          Analyze my resume
        </a>
      </main>

      <ResumeAnalyzer />
    </div>
  )
}

export default App