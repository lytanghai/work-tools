<template>
  <div class="max-w-4xl mx-auto p-6 space-y-6">
    <h2 class="text-2xl font-bold mb-4 text-gray-800">XML Format</h2>

    <!-- Expected XML -->
    <div>
      <h3 class="font-semibold">Expected XML</h3>
      <textarea v-model="expectedXML" placeholder="Paste Expected XML..."
                class="w-full h-32 p-2 border rounded resize-none"></textarea>
    </div>

    <!-- Actual XML -->
    <div>
      <h3 class="font-semibold">Actual XML</h3>
      <textarea v-model="actualXML" placeholder="Paste Actual XML..."
                class="w-full h-32 p-2 border rounded resize-none"></textarea>
    </div>

    <div class="text-center">
      <button @click="formatXML"
              class="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600">Format</button>
    </div>

    <div v-if="outputXML" class="relative mt-4">
      <button @click="copyOutput" 
              :class="copied ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'"
              class="absolute top-2 right-2 px-3 py-1 rounded hover:bg-blue-600 text-sm">
        {{ copied ? 'Copied' : 'Copy Formatted XML' }}
      </button>
      <pre class="overflow-x-auto bg-gray-50 text-gray-900 p-4 rounded">{{ outputXML }}</pre>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { XMLParser, XMLBuilder } from 'fast-xml-parser'

const expectedXML = ref('')
const actualXML = ref('')
const outputXML = ref('')
const copied = ref(false)

const reorderKeys = (expected, actual) => {
  if (typeof expected !== 'object' || typeof actual !== 'object' || !expected || !actual) return actual
  const result = {}
  for (const key of Object.keys(expected)) {
    if (key in actual) {
      result[key] = reorderKeys(expected[key], actual[key])
    }
  }
  // Add any extra keys from actual that are not in expected
  for (const key of Object.keys(actual)) {
    if (!(key in result)) result[key] = actual[key]
  }
  return result
}

const formatXML = () => {
  const parser = new XMLParser({ ignoreAttributes: false })
  const builder = new XMLBuilder({ format: true, ignoreAttributes: false })
  try {
    const expectedObj = parser.parse(expectedXML.value)
    const actualObj = parser.parse(actualXML.value)
    const formatted = reorderKeys(expectedObj, actualObj)
    outputXML.value = builder.build(formatted)
  } catch (err) {
    console.error(err)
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
