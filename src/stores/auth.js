import { defineStore } from 'pinia'
import client from '@/helpers/client'
import {jwtDecode} from 'jwt-decode'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null,
        token: localStorage.getItem('token') || ''
    }),

    getters: {
        isLoggedIn: (state) => !!state.token,

        // Decode the token to get user info
        loggedInUser: (state) => {
            return state.token ? jwtDecode(state.token) : null
        }
    },

    actions: {
        async logIn(credentials) {
            try {
                const res = await client.post('/auth/login', credentials)
                this.token = res.data.token
                this.user = { email: credentials.email }
                localStorage.setItem('token', this.token)
            } catch (error) {
                throw error.response?.data?.message || 'Login failed'
            }
        },

        async signUp(data) {
            try {
                await client.post('/auth/register', data)
            } catch (error) {
                throw error.response?.data?.message || 'Signup failed'
            }
        },

        logOut() {
            this.user = null
            this.token = ''
            localStorage.removeItem('token')
        }
    }
})
