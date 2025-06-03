import axios from 'axios'
import router from '@/routers' // make sure this is the correct router import path

const client = axios.create({
    // baseURL: 'http://localhost:8080/api/v1/',
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        'Content-Type': 'application/json',
    }
})

// ✅ Add token to request headers
client.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
}, (error) => {
    console.log('Request error:', error)
    return Promise.reject(error)
})

// ✅ Intercept 401 responses and redirect to login
client.interceptors.response.use(
    response => response,
    error => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('token')

            // 🚨 Brute force reload fallback
            if (router.currentRoute.value.name !== 'login') {
                router.replace({ name: 'login' })
            } else {
                window.location.href = '/auth/login'
            }
        }

        return Promise.reject(error)
    }
)


export default client
