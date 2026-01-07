import Axios from 'axios'

const axios = Axios.create({
  baseURL: '', 
  withCredentials: true, 
  timeout: 10000, 
})

axios.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => Promise.reject(error)
)
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.location.href = '/' 
    }
    return Promise.reject(error)
  }
)

export default axios