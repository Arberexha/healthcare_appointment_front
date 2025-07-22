<script setup>
import { ref, reactive, nextTick } from 'vue'
import { useAuthStore } from '@/stores/auth'
import DoctorService from '@/services/doctorService'
import ClinicService from '@/services/clinicService'
import AppointmentService from '@/services/appointmentService'

const authStore = useAuthStore()
const patientId = authStore.loggedInUser?.id

const messages = ref([
  {
    sender: 'bot',
    text:
        'Hello! I can help you book, view, or cancel appointments. What would you like to do?\n1. Book appointment\n2. View appointments\n3. Cancel appointment',
    id: Date.now(),
  },
])

const userInput = ref('')
const isOpen = ref(false)
const isTyping = ref(false)

const conversationState = reactive({
  step: 'start',
  doctors: [],
  clinics: [],
  appointments: [],
  selectedDoctor: null,
  selectedClinic: null,
  selectedDate: null,
  notes: '',
})

function parseMessage(text) {
  if (!text) return ''

  let escaped = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')

  escaped = escaped.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  escaped = escaped.replace(/\*(.+?)\*/g, '<em>$1</em>')
  escaped = escaped.replace(/(?:^|\n)- (.+)/g, '<li>$1</li>')
  if (escaped.includes('<li>')) {
    escaped = escaped.replace(/((?:<li>.*<\/li>)+)/g, '<ul>$1</ul>')
  }
  escaped = escaped.replace(
      /(https?:\/\/[^\s]+)/g,
      '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
  )
  escaped = escaped.replace(/\n/g, '<br>')

  return escaped
}

async function addBotMessage(text) {
  isTyping.value = true
  await new Promise((r) => setTimeout(r, 800))
  isTyping.value = false

  messages.value.push({
    sender: 'bot',
    text,
    id: Date.now(),
  })
  await scrollToBottom()
}

async function handleUserMessage(message) {
  if (!message || typeof message !== 'string') {
    await addBotMessage("Sorry, I didn't get that. Please type your response.")
    return
  }

  const trimmedMsg = message.trim()
  const trimmedMsgLower = trimmedMsg.toLowerCase()

  messages.value.push({ sender: 'user', text: message, id: Date.now() })
  await scrollToBottom()

  if (conversationState.step === 'start') {
    if (trimmedMsgLower === '1' || trimmedMsgLower.includes('book')) {
      conversationState.step = 'chooseClinic'
      conversationState.clinics = await ClinicService.getAllClinics()
      if (conversationState.clinics.length === 0) {
        await addBotMessage('No clinics found at the moment. Please try again later.')
        resetConversation()
      } else {
        const clinicList = conversationState.clinics
            .map((c, i) => `${i + 1}. ${c.name}`)
            .join('\n')
        await addBotMessage(`Please select a clinic by typing the number:\n${clinicList}`)
      }
    } else if (trimmedMsgLower === '2' || trimmedMsgLower.includes('view')) {
      const appts = await AppointmentService.getAppointmentsByPatient(patientId)
      if (appts.length === 0) {
        await addBotMessage('You have no upcoming appointments.')
      } else {
        const list = appts
            .map(
                (a) =>
                    `- Dr. ${a.doctor?.fullName || 'Unknown'} at ${new Date(
                        a.appointmentDate
                    ).toLocaleString()}`
            )
            .join('\n')
        await addBotMessage(`Your appointments:\n${list}`)
      }
      await addBotMessage(
          'What would you like to do next?\n1. Book appointment\n2. View appointments\n3. Cancel appointment'
      )
    } else if (trimmedMsgLower === '3' || trimmedMsgLower.includes('cancel')) {
      const appts = await AppointmentService.getAppointmentsByPatient(patientId)
      if (appts.length === 0) {
        await addBotMessage('You have no appointments to cancel.')
        await addBotMessage(
            'What would you like to do next?\n1. Book appointment\n2. View appointments\n3. Cancel appointment'
        )
      } else {
        conversationState.appointments = appts
        conversationState.step = 'cancelSelect'
        const list = appts
            .map(
                (a, i) =>
                    `${i + 1}. Dr. ${a.doctor?.fullName || 'Unknown'} at ${new Date(
                        a.appointmentDate
                    ).toLocaleString()}`
            )
            .join('\n')
        await addBotMessage(
            `Please type the number of the appointment you want to cancel:\n${list}`
        )
      }
    } else {
      await addBotMessage(
          'Please type 1, 2, or 3 to choose:\n1. Book appointment\n2. View appointments\n3. Cancel appointment'
      )
    }
  } else if (conversationState.step === 'chooseClinic') {
    const index = parseInt(trimmedMsg) - 1
    if (isNaN(index) || index < 0 || index >= conversationState.clinics.length) {
      await addBotMessage('Invalid selection. Please type the number corresponding to the clinic.')
    } else {
      conversationState.selectedClinic = conversationState.clinics[index]

      const allDoctors = await DoctorService.getAllDoctors()
      let filteredDoctors = allDoctors

      if (allDoctors.length > 0 && allDoctors[0].clinicIds) {
        filteredDoctors = allDoctors.filter((d) =>
            d.clinicIds?.includes(conversationState.selectedClinic.id)
        )
      }

      if (filteredDoctors.length === 0) {
        filteredDoctors = allDoctors
      }

      if (filteredDoctors.length === 0) {
        await addBotMessage(`No doctors found for this clinic. Please select a different clinic.`)
      } else {
        conversationState.doctors = filteredDoctors
        conversationState.step = 'chooseDoctor'
        const docList = conversationState.doctors
            .map((d, i) => `${i + 1}. ${d.fullName}`)
            .join('\n')
        await addBotMessage(
            `Selected clinic: ${conversationState.selectedClinic.name}.\nPlease select a doctor by typing the number:\n${docList}`
        )
      }
    }
  } else if (conversationState.step === 'chooseDoctor') {
    const index = parseInt(trimmedMsg) - 1
    if (isNaN(index) || index < 0 || index >= conversationState.doctors.length) {
      await addBotMessage('Invalid selection. Please type the number corresponding to the doctor.')
    } else {
      conversationState.selectedDoctor = conversationState.doctors[index]
      conversationState.step = 'chooseDate'
      await addBotMessage(
          `Selected Dr. ${conversationState.selectedDoctor.fullName}.\nPlease enter your preferred appointment date and time (e.g., 2025-07-23 14:00).`
      )
    }
  } else if (conversationState.step === 'chooseDate') {
    const date = new Date(trimmedMsg)
    if (isNaN(date)) {
      await addBotMessage('Invalid date format. Please enter date and time like "2025-07-23 14:00".')
    } else if (date <= new Date()) {
      await addBotMessage('Date must be in the future. Please enter a valid date.')
    } else {
      conversationState.selectedDate = date
      conversationState.step = 'notes'
      await addBotMessage('Great! Any notes or reason for the appointment? (Type "no" to skip)')
    }
  } else if (conversationState.step === 'notes') {
    conversationState.notes = trimmedMsgLower === 'no' ? '' : trimmedMsg
    conversationState.step = 'confirm'
    await addBotMessage(
        `Please confirm your appointment:\nDoctor: Dr. ${conversationState.selectedDoctor.fullName}\nClinic: ${conversationState.selectedClinic.name}\nDate: ${conversationState.selectedDate.toLocaleString()}\nNotes: ${
            conversationState.notes || 'None'
        }\n\nType "yes" to confirm or "no" to cancel.`
    )
  } else if (conversationState.step === 'confirm') {
    if (trimmedMsgLower === 'yes') {
      try {
        await AppointmentService.createAppointment({
          patientId,
          doctorId: conversationState.selectedDoctor.id,
          clinicId: conversationState.selectedClinic.id,
          appointmentDate: conversationState.selectedDate.toISOString(),
          notes: conversationState.notes,
        })
        await addBotMessage('Your appointment has been booked successfully! ✅')
      } catch (e) {
        const errorMsg = e.response?.data?.message || e.message || 'Unknown error'
        await addBotMessage(`Failed to book appointment: ${errorMsg}`)
      }
      resetConversation()
    } else {
      await addBotMessage(
          'Booking cancelled. What would you like to do next?\n1. Book appointment\n2. View appointments\n3. Cancel appointment'
      )
      resetConversation()
    }
  } else if (conversationState.step === 'cancelSelect') {
    const index = parseInt(trimmedMsg) - 1
    if (isNaN(index) || index < 0 || index >= conversationState.appointments.length) {
      await addBotMessage('Invalid selection. Please type the number of the appointment you want to cancel.')
    } else {
      try {
        const appointmentId = conversationState.appointments[index].id
        await AppointmentService.cancelAppointment(appointmentId)
        await addBotMessage('Appointment cancelled successfully.')
      } catch (e) {
        const errorMsg = e.response?.data?.message || e.message || 'Unknown error'
        await addBotMessage(`Failed to cancel appointment: ${errorMsg}`)
      }
      await addBotMessage(
          'What would you like to do next?\n1. Book appointment\n2. View appointments\n3. Cancel appointment'
      )
      resetConversation()
    }
  } else {
    await addBotMessage('Sorry, I did not understand. Please type your response.')
  }
}

async function scrollToBottom() {
  await nextTick()
  const container = document.querySelector('.messages')
  if (container) container.scrollTop = container.scrollHeight
}

function resetConversation() {
  conversationState.step = 'start'
  conversationState.selectedDoctor = null
  conversationState.selectedClinic = null
  conversationState.selectedDate = null
  conversationState.notes = ''
  conversationState.doctors = []
  conversationState.clinics = []
  conversationState.appointments = []
}

function sendMessage() {
  if (!userInput.value.trim()) return
  handleUserMessage(userInput.value.trim())
  userInput.value = ''
}
</script>

<template>
  <div>
    <button
        class="chat-toggle-btn"
        @click="isOpen = !isOpen"
        :aria-expanded="isOpen.toString()"
        aria-label="Toggle chat"
        title="Chat with CareConnect"
    >
      <svg
          v-if="!isOpen"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          width="24"
          height="24"
      >
        <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8-1.326 0-2.59-.327-3.7-.9L3 20l1.1-3.3A7.97 7.97 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
      <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          width="24"
          height="24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>

    <transition name="slide-fade">
      <div
          v-if="isOpen"
          class="chatbot-container"
          role="region"
          aria-live="polite"
          aria-label="Chatbot window"
      >
        <div class="chat-header" aria-label="Chat header">CareConnect Assistant</div>
        <div class="messages" tabindex="0" aria-live="polite" aria-relevant="additions">
          <div
              v-for="(msg, index) in messages"
              :key="msg.id + '-' + index"
              :class="['message', msg.sender === 'bot' ? 'bot-message' : 'user-message']"
              role="article"
              :aria-label="msg.sender === 'bot' ? 'Bot message' : 'User message'"
          >
            <div class="message-bubble" v-html="parseMessage(msg.text)"></div>
            <small class="msg-timestamp" aria-hidden="true">
              {{ new Date(msg.id).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}
            </small>
          </div>

          <div v-if="isTyping" class="message bot-message typing-indicator" aria-live="polite" aria-atomic="true">
            <div class="message-bubble">
              <span class="dot"></span>
              <span class="dot"></span>
              <span class="dot"></span>
            </div>
          </div>
        </div>

        <input
            v-model="userInput"
            @keyup.enter="sendMessage"
            placeholder="Type a message..."
            aria-label="Type your message here"
            autocomplete="off"
        />
      </div>
    </transition>
  </div>
</template>

<style scoped>
.chat-toggle-btn {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background-color: #2f855a;
  border: none;
  border-radius: 50%;
  width: 56px;
  height: 56px;
  color: white;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s ease;
  z-index: 1100;
}
.chat-toggle-btn:hover {
  background-color: #276749;
}

.chatbot-container {
  position: fixed;
  bottom: 90px;
  right: 20px;
  width: 350px;
  max-height: 480px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  z-index: 1100;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  overflow: hidden;
}

/* Chat header */
.chat-header {
  background-color: #2f855a;
  color: white;
  font-weight: 600;
  font-size: 18px;
  padding: 12px 16px;
  border-radius: 16px 16px 0 0;
  user-select: none;
  text-align: center;
}

/* Chat messages scroll area */
.messages {
  flex-grow: 1;
  overflow-y: auto;
  padding: 16px;
  border-bottom: 1px solid #e2e8f0;
  max-height: 370px;
  outline: none;
  background: #f0f5f9;
}

/* Message container */
.message {
  margin-bottom: 12px;
  max-width: 75%;
  display: flex;
  flex-direction: column;
}

/* Bot messages */
.bot-message {
  align-self: flex-start;
  text-align: left;
}

/* User messages */
.user-message {
  align-self: flex-end;
  text-align: right;
}

/* Message bubble */
.message-bubble {
  padding: 12px 18px;
  border-radius: 20px;
  font-size: 14px;
  line-height: 1.4;
  white-space: pre-wrap;
  word-wrap: break-word;
  user-select: text;
}

/* Bot bubble styling */
.bot-message .message-bubble {
  background-color: #e6fffa;
  color: #2c7a7b;
  box-shadow: 1px 1px 8px rgba(44, 122, 123, 0.15);
}

/* User bubble styling */
.user-message .message-bubble {
  background-color: #90cdf4;
  color: #2a4365;
  box-shadow: 1px 1px 8px rgba(42, 67, 101, 0.15);
  font-weight: 600;
}

/* Links */
.message-bubble a {
  color: #3182ce;
  text-decoration: underline;
}

.message-bubble a:hover,
.message-bubble a:focus {
  color: #2c5282;
  outline: none;
}

/* Lists */
.message-bubble ul {
  padding-left: 20px;
  margin: 8px 0;
  list-style-type: disc;
  color: #2c7a7b;
}

.message-bubble li {
  margin-bottom: 4px;
}

/* Timestamp below each message */
.msg-timestamp {
  font-size: 10px;
  color: #94a3b8;
  margin-top: 4px;
  user-select: none;
}

/* Typing indicator dots */
.typing-indicator .message-bubble {
  background-color: #e6fffa;
  width: 50px;
  display: flex;
  justify-content: center;
  padding: 10px 12px;
}

.typing-indicator .dot {
  height: 8px;
  width: 8px;
  margin: 0 4px;
  background-color: #2c7a7b;
  border-radius: 50%;
  display: inline-block;
  animation: blink 1.4s infinite both;
}

.typing-indicator .dot:nth-child(1) {
  animation-delay: 0s;
}
.typing-indicator .dot:nth-child(2) {
  animation-delay: 0.2s;
}
.typing-indicator .dot:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes blink {
  0%,
  80%,
  100% {
    opacity: 0.3;
  }
  40% {
    opacity: 1;
  }
}

/* Input */
input {
  border: none;
  border-top: 1px solid #e2e8f0;
  padding: 14px 16px;
  font-size: 15px;
  outline: none;
  border-radius: 0 0 16px 16px;
  font-family: inherit;
  background: #fefefe;
  caret-color: #2f855a;
}

/* Transition for chat open/close */
.slide-fade-enter-active {
  transition: all 0.4s ease;
}
.slide-fade-leave-active {
  transition: all 0.3s ease;
}
.slide-fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.slide-fade-enter-to {
  opacity: 1;
  transform: translateY(0);
}
.slide-fade-leave-from {
  opacity: 1;
  transform: translateY(0);
}
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
