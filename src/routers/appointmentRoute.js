import AppointmentView from '@/views/appointment/AppointmentView.vue'
import AppointmentBookView from '@/views/appointment/AppointmentBookView.vue'

export default [
    {
        path: '/appointment',
        name: 'appointment',
        component: AppointmentView,
        meta: { requiresAuth: true }
    },
    {
        path: '/appointment/book/:doctorId/:clinicId',
        name: 'appointment-book',
        component: AppointmentBookView,
        meta: { requiresAuth: true }
    }
]
