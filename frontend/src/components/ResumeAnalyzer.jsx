import { useState } from 'react'
import AnalysisResult from './AnalysisResult'

function ResumeAnalyzer() {
  const [file, setFile] = useState(null)
  const [jobDescription, setJobDescription] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  function handleFileChange(event) {
  const selectedFile = event.target.files[0]

  if (!selectedFile) {
    setFile(null)
    return
  }

  if (selectedFile.type !== 'application/pdf') {
    alert('Please upload a PDF file.')
    event.target.value = ''
    setFile(null)
    return
  }

  if (selectedFile.size > 5 * 1024 * 1024) {
    alert('File size must not exceed 5 MB.')
    event.target.value = ''
    setFile(null)
    return
  }

  setFile(selectedFile)
}

  function handleSubmit(event) {
  event.preventDefault()

  if (!file || !jobDescription.trim()) {
    alert('Please upload a resume and enter a job description.')
    return
  }

  setLoading(true)
  setResult(null)

  setTimeout(() => {
    setResult({
      score: 60,
      matchedSkills: ['Python', 'SQL', 'Git'],
      missingSkills: ['FastAPI', 'Docker'],
      recommendations:
        'Improve your FastAPI and Docker skills.'
    })

    setLoading(false)
  }, 2000)
}
  return (
    <section id="analyzer">
      <h2>Resume Analyzer</h2>
      <p>Discover how well your resume matches the job.</p>

      <form className="analyzer-form" onSubmit={handleSubmit}>

        <label>Upload your resume</label>

        <div className="upload-area">
          <input
            type="file"
            accept=".pdf"
            onChange={(event) =>
              setFile(event.target.files[0] || null)
            }
          />

          <p>
            {file ? file.name : 'Upload a PDF file'}
          </p>
        </div>

        <label htmlFor="job-description">
          Job Description
        </label>

        <textarea
          id="job-description"
          placeholder="Paste the job description here..."
          value={jobDescription}
          onChange={(event) =>
            setJobDescription(event.target.value)
          }
        />

        <button
  type="submit"
  className="primary-button"
  disabled={loading}
>
  {loading ? 'Analyzing...' : 'Analyze Resume'}
</button>

      </form>

      {result && <AnalysisResult result={result} />}

    </section>
  )
}

export default ResumeAnalyzer