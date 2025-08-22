<template>
  <div class="max-w-4xl mx-auto p-6 space-y-6">
    <h2 class="text-2xl font-bold text-gray-800 mb-4">JSON Beautify</h2>

    <!-- Input JSON -->
    <textarea v-model="inputJson" 
              placeholder="Paste your JSON here..."
              class="w-full h-40 p-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"></textarea>

    <!-- Beautify Button -->
    <div class="text-center">
      <button @click="beautifyJson"
              class="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
        Beautify
      </button>
    </div>

    <!-- Output JSON -->
    <div v-if="outputJson" class="relative">
      <button @click="copyOutput"
              :class="copied ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'"
              class="absolute top-2 right-2 px-3 py-1 rounded hover:bg-blue-600 transition text-sm">
        {{ copied ? 'Copied' : 'Copy JSON' }}
      </button>
      <pre class="overflow-x-auto bg-gray-50 text-gray-900 p-4 rounded mt-4">
{{ outputJson }}
      </pre>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const inputJson = ref('')
const outputJson = ref('')
const copied = ref(false)

const beautifyJson = () => {
  if (!inputJson.value.trim()) return
  try {
    const parsed = JSON.parse(inputJson.value)
    outputJson.value = JSON.stringify(parsed, null, 2)
  } catch (err) {
    outputJson.value = 'Invalid JSON'
    console.error(err)
  }
}

const copyOutput = async () => {
  if (!outputJson.value) return
  await navigator.clipboard.writeText(outputJson.value)
  copied.value = true
  setTimeout(() => copied.value = false, 1500)
}
</script>
