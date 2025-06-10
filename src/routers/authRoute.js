import LoginView from '@/views/auth/LoginView.vue'
import SignupView from '@/views/auth/SignupView.vue'
import ForgotPasswordView from "@/views/auth/ForgotPasswordView.vue";
import ResetPassword from "@/views/auth/ResetPassword.vue";
export default[
      {
            path: '/auth/login',
            name: 'login',
            component: LoginView,
            meta: {
                requiresAuth: false,
            }
        },
        {
            path: '/auth/signup',
            name: 'signup',
            component: SignupView,
            meta: {
                requiresAuth: false,
            }
        },
        {
            path: '/auth/forgot-password',
            name: 'forgot-password',
            component: ForgotPasswordView,
            meta: { requiresAuth: false }
        },
        {
            path: '/auth/reset-password',
            name: 'reset-password',
            component: ResetPassword,
            meta: { requiresAuth: false }
        }

]