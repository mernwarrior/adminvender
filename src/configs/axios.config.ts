import axios from 'axios'
import authConfig from 'src/configs/auth'

export const BASE_URL = process?.env?.NEXT_PUBLIC_API_BASE_URL
export const BASE_IMAGE = process?.env?.NEXT_PUBLIC_API_IMAGE_URL


// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: `${BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  },
  timeout: 10000
})

// Request Interceptor
axiosInstance.interceptors.request.use(
  config => {
    const token = window.localStorage.getItem(authConfig.storageTokenKeyName)
   if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  error => {
    console.error('Request Error:', error)

    return Promise.reject(error)
  }
)

// Response Interceptor
axiosInstance.interceptors.response.use(
  response => {
    return response
  },
  error => {
    console.error('Response Error:', error)
    if (error.response && error.response.status === 401) {
      window.location.href = '/login'
    }

    return Promise.reject(error)
  }
)

export default axiosInstance
