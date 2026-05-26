// src/configs/blogs.axios.ts

import axios from 'axios'
import authConfig from 'src/configs/auth'

const apiBaseUrl = process?.env?.NEXT_PUBLIC_API_BASE_URL

const Nfttest = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  },
  timeout: 10000
})

// ✅ Add request interceptor
Nfttest.interceptors.request.use(
  config => {
    const token = window.localStorage.getItem(authConfig.storageTokenKeyName)
    if (token) {
      config.headers.Authorization = `${token}`
    }
    
    return config

  },
  error => Promise.reject(error)
)

// ✅ Add response interceptor
Nfttest.interceptors.response.use(
  response => response,
  error => {
    console.error('NFT API Error:', error)
    if (error.response?.status === 401) {
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default Nfttest
