<template>
  <div class="max-w-4xl mx-auto p-6 space-y-6">
    <h2 class="text-2xl font-bold mb-4 text-gray-800">JSON Format</h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <!-- JSON A (Expected) -->
      <div>
        <label class="font-semibold mb-1 block">JSON A (Expected)</label>
        <textarea v-model="jsonA" placeholder="Paste expected JSON..."
                  class="w-full h-40 p-2 border border-gray-300 rounded resize-none"></textarea>
      </div>

      <!-- JSON B (Actual) -->
      <div>
        <label class="font-semibold mb-1 block">JSON B (Actual)</label>
        <textarea v-model="jsonB" placeholder="Paste actual JSON..."
                  class="w-full h-40 p-2 border border-gray-300 rounded resize-none"></textarea>
      </div>
    </div>

    <!-- Format Button -->
    <div class="text-center mt-4">
      <button @click="formatJSON"
              class="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
        Format
      </button>
    </div>

    <!-- Result -->
    <div v-if="outputJson" class="relative mt-4">
      <button @click="copyOutput"
              :class="copied ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'"
              class="absolute top-2 right-2 px-3 py-1 rounded hover:bg-blue-600 transition text-sm">
        {{ copied ? 'Copied' : 'Copy JSON' }}
      </button>
      <pre class="overflow-x-auto bg-gray-50 text-gray-900 p-4 rounded mt-2">{{ outputJson }}</pre>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const jsonA = ref('')
const jsonB = ref('')
const outputJson = ref('')
const copied = ref(false)

/**
 * Reorder JSON keys of actual (b) based on expected (a)
 */
const formatJSON = () => {
  if (!jsonA.value.trim() || !jsonB.value.trim()) return

  let parsedA, parsedB
  try {
    parsedA = JSON.parse(jsonA.value)
    parsedB = JSON.parse(jsonB.value)
  } catch (err) {
    outputJson.value = 'Invalid JSON'
    return
  }

  const reorderKeys = (expected, actual) => {
    if (Array.isArray(expected) && Array.isArray(actual)) {
      return actual.map((item, idx) => reorderKeys(expected[idx], item))
    } else if (typeof expected === 'object' && expected !== null && typeof actual === 'object' && actual !== null) {
      const res = {}
      Object.keys(expected).forEach(key => {
        res[key] = key in actual ? actual[key] : null
      })
      return res
    } else {
      return actual
    }
  }

  const formatted = reorderKeys(parsedA, parsedB)
  outputJson.value = JSON.stringify(formatted, null, 2)
}

// Copy result
const copyOutput = async () => {
  if (!outputJson.value) return
  await navigator.clipboard.writeText(outputJson.value)
  copied.value = true
  setTimeout(() => copied.value = false, 1500)
}
</script>

<style scoped>
textarea { font-family: monospace; }
pre { font-family: monospace; line-height: 1.4; }
</style>
