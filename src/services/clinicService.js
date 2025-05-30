import client from '@/helpers/client.js'

class ClinicService {
    async createClinic(clinic) {
        const response = await client.post('clinics', clinic)
        return response.status === 201 ? response.data : null
    }

    async getAllClinics() {
        const response = await client.get('clinics')
        return response.data
    }

    async getClinicById(id) {
        const response = await client.get(`clinics/${id}`)
        return response.status === 200 ? response.data : null
    }

    async updateClinic(id, clinic) {
        const response = await client.put(`clinics/${id}`, clinic)
        return response.status === 200 ? response.data : null
    }

    async deleteClinic(id) {
        const response = await client.delete(`clinics/${id}`)
        return response.status === 204
    }

}

export default new ClinicService()
