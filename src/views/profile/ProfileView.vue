<script setup>
import Navbar from '@/components/ui/Navbar.vue'
import Sidebar from '@/components/ui/Sidebar.vue'
import { ref, provide, onMounted } from 'vue'
import axios from '@/helpers/client.js'
import { useAuthStore } from '@/stores/auth'
import {useRouter} from "vue-router";

const showSidebar = ref(true)
const toggleSidebar = () => {
  showSidebar.value = !showSidebar.value
}
provide('toggleSidebar', toggleSidebar)



const user = ref(null)
const router = useRouter()
const handleForgetPassword = () => {
  // Handle password reset logic here
  router.push('/auth/reset-password')
}

onMounted(async () => {
  try {
    const authStore = useAuthStore()
    const decodedUser = authStore.loggedInUser

    if (!decodedUser || !decodedUser.id) {
      console.error('User ID not found in token')
      return
    }

    const response = await axios.get(`/users/${decodedUser.id}`)
    user.value = response.data
  } catch (err) {
    console.error('Error fetching user profile:', err)
  }
})
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />
    <div class="d-flex flex-grow-1">
      <Sidebar v-if="showSidebar" />
      <div class="flex-grow-1 d-flex justify-content-center align-items-center p-4">
        <div v-if="user" class="profile-card card shadow-lg rounded-4 p-5 w-100" style="max-width: 700px;">
          <div class="text-center mb-4">
            <img src="https://cdn-icons-png.flaticon.com/512/847/847969.png" alt="Avatar"
                 style="width: 80px; height: 80px;" class="rounded-circle shadow-sm mb-2" />
            <h4 class="text-success fw-bold"><i></i>Your Profile</h4>
          </div>

          <div class="row">
            <div class="col-md-6 mb-3">
              <small class="text-muted"><i class="bi bi-person-fill me-1"></i>Full Name</small>
              <div class="fw-semibold text-dark">{{ user.fullName }}</div>
            </div>
            <div class="col-md-6 mb-3">
              <small class="text-muted"><i class="bi bi-envelope-fill me-1"></i>Email</small>
              <div class="fw-semibold text-dark">{{ user.email }}</div>
            </div>
            <div class="col-md-6 mb-3">
              <small class="text-muted"><i class="bi bi-telephone-fill me-1"></i>Phone Number</small>
              <div class="fw-semibold text-dark">{{ user.phoneNumber }}</div>
            </div>
            <div class="col-md-3 mb-3">
              <small class="text-muted"><i class="bi bi-cake-fill me-1"></i>Age</small>
              <div class="fw-semibold text-dark">{{ user.age }}</div>
            </div>
            <div class="col-md-3 mb-3">
              <small class="text-muted"><i class="bi bi-gender-ambiguous me-1"></i>Gender</small>
              <div class="fw-semibold text-dark text-capitalize">{{ user.gender }}</div>
            </div>
            <!-- Add this at the end of the profile-card div -->
            <div class="mt-4 text-center">
              <button @click="handleForgetPassword" class="btn btn-outline-warning fw-semibold">
                🔑 Change Password?
              </button>
            </div>

          </div>
        </div>

        <p v-else class="text-muted">Loading user data...</p>
      </div>
    </div>
  </div>
</template>


<style scoped>
.profile-card {
  background: linear-gradient(to bottom right, #ffffff, #f9fdf9);
  border: none;
  transition: box-shadow 0.3s ease;
}

.profile-card:hover {
  box-shadow: 0 10px 20px rgba(0, 128, 0, 0.15);
}

small {
  font-size: 0.8rem;
}
</style>
