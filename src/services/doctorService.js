import axios from '@/helpers/client.js'  // or axios base instance you use

const getAllDoctors = async () => {
    const response = await axios.get('/doctors')
    return response.data  // Ensure your backend returns JSON array here
}
const createDoctor = async (data) => {
    const response = await axios.post('/doctors', data)
    return response.data
}

const getDoctorById = async (id) => {
    const response = await axios.get(`/doctors/${id}`)
    return response.data
}

const updateDoctor = async (id, data) => {
    const response = await axios.put(`/doctors/${id}`, data)
    return response.data
}

const deleteDoctor = async (id) => {
    await axios.delete(`/doctors/${id}`)
}

const getDoctorsByClinic = async (clinicId) => {
    const response = await axios.get(`/doctors?clinicId=${clinicId}`)
    return response.data
}

export default {
    getAllDoctors,
    deleteDoctor,
    createDoctor,
    getDoctorById,
    updateDoctor,
    getDoctorsByClinic
}
