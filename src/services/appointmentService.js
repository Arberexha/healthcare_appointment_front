import client from '@/helpers/client.js'

class AppointmentService {
    async getAllAppointments() {
        const response = await client.get('/appointments')
        return response.data
    }

    async getAppointmentById(id) {
        const response = await client.get(`/appointments/${id}`)
        return response.data
    }

    async createAppointment(appointmentDto) {
        const response = await client.post('/appointments', appointmentDto)
        return response.status === 201 ? response.data : null
    }

    async updateAppointment(id, appointmentDto) {
        const response = await client.put(`/appointments/${id}`, appointmentDto)
        return response.status === 200 ? response.data : null
    }

    async deleteAppointment(id) {
        const response = await client.delete(`/appointments/${id}`)
        return response.status === 204
    }

    async getAppointmentsByClinic(clinicId) {
        const response = await client.get(`/appointments?clinicId=${clinicId}`)
        return response.data
    }

    async getAppointmentsByDoctor(doctorId) {
        const response = await client.get(`/appointments/doctors/${doctorId}`)
        return response.data
    }

    async getAppointmentsByPatient(patientId) {
        const response = await client.get(`/appointments/patients/${patientId}`)
        return response.data
    }

    async cancelAppointment(id) {
        const response = await client.put(`/appointments/${id}/cancel`)
        return response.status === 200
    }
}

export default new AppointmentService()
