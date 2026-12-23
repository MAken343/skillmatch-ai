const API_URL = 'http://localhost:8000'

export async function analyzeResume(file, jobDescription) {
  const formData = new FormData()

  formData.append('file', file)
  formData.append('jobDescription', jobDescription)

  const response = await fetch(`${API_URL}/api/analyze`, {
    method: 'POST',
    body: formData
  })

  if (!response.ok) {
    throw new Error('Failed to analyze resume.')
  }

  return await response.json()
}