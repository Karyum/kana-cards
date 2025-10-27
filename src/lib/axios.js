import axios from 'axios'
import { env } from '../config'
import secureLocalStorage from 'react-secure-storage'
import { toast } from '../components/ui/use-toast'

const client = axios.create({
  baseURL: `${env.apiUrl}/api`,
  withCredentials: true,
})

client.interceptors.response.use(
  (response) => {
    if (response.data.message) {
      toast({ title: response.data.message })
    }

    if (response.data.token) {
      secureLocalStorage.setItem('kana-token', response.data.token)
    }

    if (response.data.status === 200) {
      toast({ title: 'Success' })
    }

    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      if (window.location.pathname.indexOf('/auth') === -1) {
        window.location.href = '/auth/sign'
      }
    }

    if (error.response?.status === 403) {
      toast({ title: 'You do not have permission to perform this action' })
    }

    if (error.response?.status === 400) {
      toast({ title: error.response?.data.message })
    }

    return Promise.reject(error)
  }
)

client.interceptors.request.use((request) => {
  request.headers = {
    ...request.headers,
    Authorization: String(secureLocalStorage.getItem('kana-token')) || '',
  }

  return request
})

export default client
