
import { useState } from 'react'
import AnalysisResult from './AnalysisResult'

function ResumeAnalyzer() {
  const [file, setFile] = useState(null)
  const [jobDescription, setJobDescription] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState('')

  function validateFile(selectedFile) {
    setError('')
    setResult(null)

    if (!selectedFile) {
      setFile(null)
      return
    }

    if (selectedFile.type !== 'application/pdf') {
      setError('Please upload a PDF file.')
      setFile(null)
      return
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File size must not exceed 5 MB.')
      setFile(null)
      return
    }

    setFile(selectedFile)
  }

  function handleFileChange(event) {
    validateFile(event.target.files[0])
    event.target.value = ''
  }

  function handleDragOver(event) {
    event.preventDefault()
    if (!loading) setDragging(true)
  }

  function handleDragLeave(event) {
    event.preventDefault()
    setDragging(false)
  }

  function handleDrop(event) {
    event.preventDefault()
    setDragging(false)

    if (loading) return

    validateFile(event.dataTransfer.files[0])
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (loading) return

    setError('')

    if (!file) {
      setError('Please upload your resume.')
      return
    }

    if (!jobDescription.trim()) {
      setError('Please enter a job description.')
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

        <label htmlFor="resume-file">
          Upload your resume
        </label>

        <div
          className={`upload-area ${dragging ? 'dragging' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="upload-icon">📄</div>

          <h3>Drag and drop your resume</h3>
          <p>or browse files from your device</p>

          <input
            type="file"
            id="resume-file"
            accept=".pdf"
            onChange={handleFileChange}
            disabled={loading}
            hidden
          />

          <label
            htmlFor="resume-file"
            className="browse-button"
          >
            Browse files
          </label>

          <p>PDF only · Maximum 5 MB</p>

          {file && (
            <p className="selected-file">
              {file.name}
            </p>
          )}
        </div>

        <label htmlFor="job-description">
          Job Description
        </label>

        <textarea
          id="job-description"
          placeholder="Paste the job description here..."
          value={jobDescription}
          disabled={loading}
          onChange={(event) => {
            setJobDescription(event.target.value)
            setResult(null)
            setError('')
          }}
        />

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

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
