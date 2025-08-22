<template>
  <div class="max-w-4xl mx-auto p-6 space-y-6">
    <h2 class="text-2xl font-bold mb-4 text-gray-800">XML Beautify</h2>

    <!-- Input XML -->
    <textarea v-model="inputXML" placeholder="Paste XML here..."
              class="w-full h-40 p-4 border border-gray-300 rounded resize-none"></textarea>

    <!-- Beautify Button -->
    <div class="text-center">
      <button @click="beautifyXML"
              class="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
        Beautify
      </button>
    </div>

    <!-- Output -->
    <div v-if="outputXML" class="relative">
      <button @click="copyOutput"
              :class="copied ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'"
              class="absolute top-2 right-2 px-3 py-1 rounded hover:bg-blue-600 transition text-sm">
        {{ copied ? 'Copied' : 'Copy XML' }}
      </button>
      <pre class="overflow-x-auto bg-gray-50 text-gray-900 p-4 rounded mt-2">{{ outputXML }}</pre>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { XMLParser, XMLBuilder } from 'fast-xml-parser'

const inputXML = ref('')
const outputXML = ref('')
const copied = ref(false)

const beautifyXML = () => {
  if (!inputXML.value.trim()) return

  const parser = new XMLParser({ ignoreAttributes: false, parseTagValue: false })
  const builder = new XMLBuilder({ format: true, ignoreAttributes: false })
  
  try {
    const parsed = parser.parse(inputXML.value)
    outputXML.value = builder.build(parsed)
  } catch (err) {
    outputXML.value = 'Invalid XML'
  }
}

const copyOutput = async () => {
  if (!outputXML.value) return
  await navigator.clipboard.writeText(outputXML.value)
  copied.value = true
  setTimeout(() => copied.value = false, 1500)
}
</script>

<style scoped>
textarea { font-family: monospace; }
pre { font-family: monospace; line-height: 1.4; }
</style>
