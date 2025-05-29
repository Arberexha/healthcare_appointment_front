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
}

export default new UserService()
