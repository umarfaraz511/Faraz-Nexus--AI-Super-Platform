import axios from 'axios'
const api = axios.create({ baseURL: '/api', timeout: 60000 })

export const chatAPI = { send: d => api.post('/chat/send', d) }
export const studentAPI = {
  studyGuide: d => api.post('/student/study-guide', d),
  careerPath: d => api.post('/student/career-path', d),
  quiz: d => api.post('/student/quiz', d),
  explain: d => api.post('/student/explain', d),
}
export const careerAPI = {
  generateCV: d => api.post('/career/generate-cv', d),
  coverLetter: d => api.post('/career/cover-letter', d),
  jobMatch: d => api.post('/career/job-match', d, { headers: { 'Content-Type': 'multipart/form-data' } }),
  email: d => api.post('/career/email', d),
}
export const healthAPI = {
  analyze: d => api.post('/health/analyze', d, { headers: { 'Content-Type': 'multipart/form-data' } }),
  symptoms: d => api.post('/health/symptoms', d),
  medication: d => api.post('/health/medication', d),
  advice: d => api.post('/health/advice', d),
}
export const legalAPI = {
  search: d => api.post('/legal/search', d),
  rights: d => api.post('/legal/rights', d),
  explain: d => api.post('/legal/explain', d),
}
export const jobsAPI = {
  search: d => api.post('/jobs/search', d),
  applyEmail: d => api.post('/jobs/apply-email', d),
}
export const portfolioAPI = { generate: d => api.post('/portfolio/generate', d) }
export const businessAPI = {
  strategy: d => api.post('/business/strategy', d),
  competitor: d => api.post('/business/competitor', d),
  content: d => api.post('/business/content', d),
  plan: d => api.post('/business/plan', d),
}
export default api
