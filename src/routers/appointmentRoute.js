import AppointmentView from '@/views/appointment/AppointmentView.vue'
import AppointmentBookView from '@/views/appointment/AppointmentBookView.vue'

import CancelledAppointmentsView from '@/views/appointment/CancelledAppointments.vue'
import ConfirmedAppointments from "@/views/appointment/ConfirmedAppointments.vue";

import CompletedAppointments from "@/views/appointment/CompletedAppointments.vue";
import AppointmentBookUserView from "@/views/appointment/AppointmentBookUserView.vue";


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
    },
    {
        path: '/doctor/upcoming-appointments',
        name: 'upcoming-appointments',
        component: ConfirmedAppointments,
        meta: { requiresAuth: true }
    },
    {
        path: '/appointment/book',
        name: 'appointment-book-user',
        component: AppointmentBookUserView,
        meta: { requiresAuth: true }
    },
    {
        path: '/doctor/cancelled-appointments',
        name: 'cancelled-appointments',
        component: CancelledAppointmentsView,
        meta: { requiresAuth: true }
    },
    {
        path: '/doctor/completed-appointments',
        name: 'completed-appointments',
        component: CompletedAppointments,
        meta: { requiresAuth: true }
    }
]
