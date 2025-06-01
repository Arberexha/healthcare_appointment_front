import client from '@/helpers/client.js'

class UserService {
    async getAllUsers() {
        const response = await client.get('users')
        return response.data
    }

    async createDoctor(doctorDto) {
        const response = await client.post('doctors', doctorDto)
        return response.status === 201 ? response.data : null
    }

    async createReceptionist(receptionistDto) {
        const response = await client.post('users/receptionists', receptionistDto)
        return response.status === 201 ? response.data : null
    }

    getUsersByRoleAndClinic(role, clinicId) {
        return client.get(`/users?role=${role}&clinicId=${clinicId}`).then(res => res.data)
    }

}

export default new UserService()
