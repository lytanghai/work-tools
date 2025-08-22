<template>
  <div class="max-w-5xl mx-auto p-6 space-y-6">
    <h2 class="text-2xl font-bold mb-4 text-gray-800">Decode KHQR</h2>

    <!-- Drag & Drop / Clickable Input -->
    <div @click="fileInput.click()" @drop.prevent="handleDrop" @dragover.prevent
      class="w-full border-2 border-dashed border-gray-300 rounded p-8 text-center cursor-pointer hover:border-gray-500 transition">
      <p v-if="!image">Click or drag & drop an image here</p>
      <input type="file" accept="image/*" @change="handleFile" class="hidden" ref="fileInput" />
      <img v-if="image" :src="image" class="mx-auto mt-4 max-h-96 object-contain" />
    </div>

    <!-- QR String Result -->
    <div v-if="result"
      class="w-full p-6 bg-blue-100 text-blue-800 rounded shadow flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div class="flex-1">
        <h3 class="font-semibold text-lg mb-2">Decoded QR String:</h3>
        <p class="break-all text-gray-800">{{ result }}</p>
      </div>
      <div class="flex gap-2 flex-wrap">
        <button @click="copyResult('qr')" :class="copiedQR ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'"
          class="px-4 py-2 rounded hover:bg-blue-600 transition whitespace-nowrap">
          {{ copiedQR ? 'Copied' : 'Copy QR' }}
        </button>

        <button @click="checkQR()"
          class="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition whitespace-nowrap">
          Check
        </button>
      </div>
    </div>

    <!-- KHQR JSON Result -->
<div v-if="decodedData"
     class="w-full p-6 bg-green-100 text-green-800 rounded shadow relative">
  <!-- Copy Button at Top Right -->
  <button @click="copyResult('json')"
          :class="copiedJSON ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'"
          class="absolute top-4 right-4 px-3 py-1 rounded hover:bg-blue-600 transition text-sm whitespace-nowrap">
    {{ copiedJSON ? 'Copied' : 'Copy JSON' }}
  </button>

  <h3 class="font-semibold text-lg mb-2">Decoded KHQR JSON:</h3>
  <pre class="overflow-x-auto bg-gray-50 text-gray-900 p-4 rounded">
{{ beautifyJSON(decodedData) }}
  </pre>
</div>



  </div>
</template>

<script setup>
import { ref } from 'vue'
import QrCode from 'qrcode-decoder'
import axios from 'axios'

const image = ref(null)
const result = ref(null)
const fileInput = ref(null)
const copiedQR = ref(false)
const copiedJSON = ref(false)
const decodedData = ref(null)

// Beautify JSON function
const beautifyJSON = (data) => JSON.stringify(data, null, 2)

const decodeQR = async (file) => {
  const reader = new FileReader()
  reader.onload = async (e) => {
    image.value = e.target.result
    const qr = new QrCode()
    try {
      const res = await qr.decodeFromImage(e.target.result)
      result.value = res.data || ''
    } catch (err) {
      result.value = ''
      console.error(err)
    }
  }
  reader.readAsDataURL(file)
}

const handleFile = (e) => {
  const file = e.target.files[0]
  if (file) decodeQR(file)
}

const handleDrop = (e) => {
  const file = e.dataTransfer.files[0]
  if (file) decodeQR(file)
}

const copyResult = async (type) => {
  try {
    if (type === 'qr' && result.value) {
      await navigator.clipboard.writeText(result.value)
      copiedQR.value = true
      setTimeout(() => copiedQR.value = false, 1500)
    } else if (type === 'json' && decodedData.value) {
      await navigator.clipboard.writeText(JSON.stringify(decodedData.value, null, 2))
      copiedJSON.value = true
      setTimeout(() => copiedJSON.value = false, 1500)
    }
  } catch (err) {
    console.error('Failed to copy:', err)
  }
}

const checkQR = async () => {
  if (!result.value) return
  try {
    const response = await axios.post('http://localhost:3000/api/khqr/decode', {
      qrString: result.value
    }, {
      headers: { 'Content-Type': 'application/json' }
    })
    decodedData.value = response.data.decoded.data
  } catch (err) {
    console.error('Failed to check QR:', err)
  }
}
</script>
