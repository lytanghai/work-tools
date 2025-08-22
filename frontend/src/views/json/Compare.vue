<template>
  <div class="max-w-6xl mx-auto p-6 space-y-6">
    <h2 class="text-2xl font-bold mb-4">JSON Compare</h2>

    <div class="flex gap-4 mb-4">
      <label>Number of JSONs:</label>
      <input type="number" min="2" v-model.number="numInputs" @change="jsonInputs = Array(numInputs).fill('')"
             class="border p-1 rounded w-16 text-center"/>
    </div>

    <div v-for="(input, idx) in jsonInputs" :key="idx" class="mb-4">
      <h3 class="font-semibold mb-1">JSON {{ idx + 1 }}</h3>
      <textarea v-model="jsonInputs[idx]" placeholder="Paste JSON here..."
                class="w-full h-40 p-3 border rounded resize-none focus:ring-2 focus:ring-blue-400"></textarea>
    </div>

    <div class="text-center">
      <button @click="compareJSONs" class="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
        Compare
      </button>
    </div>

    <div v-if="diffResults.length" class="mt-6 space-y-6">
      <h3 class="text-xl font-bold mb-2">Differences Only</h3>
      <div v-for="(diff, idx) in diffResults" :key="idx" class="relative bg-gray-50 p-4 rounded shadow">
        <button @click="copyDiff(idx)"
                :class="copied[idx] ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'"
                class="absolute top-2 right-2 px-3 py-1 rounded text-sm hover:bg-blue-600 transition">
          {{ copied[idx] ? 'Copied' : 'Copy JSON' }}
        </button>
        <pre class="overflow-x-auto text-gray-900">{{ JSON.stringify(diff, null, 2) }}</pre>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref } from 'vue'

const numInputs = ref(2)
const jsonInputs = ref(Array(numInputs.value).fill(''))
const diffResults = ref([])
const copied = ref({})

const compareJSONs = () => {
  let parsed = []
  try {
    parsed = jsonInputs.value.map(str => JSON.parse(str))
  } catch (err) {
    alert('Invalid JSON detected!')
    return
  }

  // Collect all keys including array indices
  const allPaths = new Set()
  parsed.forEach(obj => flattenKeys(obj).forEach(p => allPaths.add(p)))

  const diffsPerJSON = parsed.map(obj => {
    const diffObj = {}
    allPaths.forEach(path => {
      const values = parsed.map(o => getValueByPath(o, path))
      if (!values.every(v => JSON.stringify(v) === JSON.stringify(values[0]))) {
        setValueByPath(diffObj, path, getValueByPath(obj, path))
      }
    })
    return diffObj
  })

  diffResults.value = diffsPerJSON
  copied.value = {}
  diffResults.value.forEach((_, i) => copied.value[i] = false)
}

// Flatten object including arrays
function flattenKeys(obj, prefix = '') {
  let keys = []
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      const fullKey = `${prefix}[${idx}]`
      if (item && typeof item === 'object') {
        keys = keys.concat(flattenKeys(item, fullKey))
      } else {
        keys.push(fullKey)
      }
    })
  } else if (obj && typeof obj === 'object') {
    for (const k in obj) {
      const fullKey = prefix ? `${prefix}.${k}` : k
      if (obj[k] && typeof obj[k] === 'object') {
        keys = keys.concat(flattenKeys(obj[k], fullKey))
      } else {
        keys.push(fullKey)
      }
    }
  }
  return keys
}

// Get value by path including array indices
function getValueByPath(obj, path) {
  return path.split(/[\.\[\]]/).filter(Boolean).reduce((o, k) => o ? o[k] : undefined, obj)
}

// Set value by path (to build diff object)
function setValueByPath(obj, path, value) {
  const keys = path.split(/[\.\[\]]/).filter(Boolean)
  let temp = obj
  keys.forEach((k, i) => {
    if (i === keys.length - 1) {
      temp[k] = value
    } else {
      if (!temp[k] || typeof temp[k] !== 'object') temp[k] = {}
      temp = temp[k]
    }
  })
}

// Copy per JSON
const copyDiff = async (idx) => {
  const text = JSON.stringify(diffResults.value[idx], null, 2)
  await navigator.clipboard.writeText(text)
  copied.value[idx] = true
  setTimeout(() => copied.value[idx] = false, 1500)
}
</script>


<!-- <script setup>
import { ref } from 'vue'

const numInputs = ref(2) // default 2 JSON inputs
const jsonInputs = ref(Array(numInputs.value).fill(''))
const diffResults = ref([])  // store per-JSON highlighted output
const copied = ref({})       // track copy state for each JSON

// Compare JSONs and highlight differences
const compareJSONs = () => {
  let parsed = []
  try {
    parsed = jsonInputs.value.map(str => JSON.parse(str))
  } catch (err) {
    alert('Invalid JSON detected!')
    return
  }

  // Collect all keys and differences
  const allKeys = new Set()
  parsed.forEach(obj => flattenKeys(obj).forEach(k => allKeys.add(k)))

  const diffsPerJSON = parsed.map(obj => {
    const diffObj = {}
    allKeys.forEach(key => {
      const values = parsed.map(o => getValueByPath(o, key))
      // Only keep keys that differ
      if (!values.every(v => JSON.stringify(v) === JSON.stringify(values[0]))) {
        diffObj[key] = getValueByPath(obj, key)
      }
    })
    return diffObj
  })

  diffResults.value = diffsPerJSON
  copied.value = {}
  diffResults.value.forEach((_, i) => copied.value[i] = false)
}

// Helper: Flatten object keys (nested keys using dot notation)
function flattenKeys(obj, prefix = '') {
  let keys = []
  for (const k in obj) {
    const fullKey = prefix ? `${prefix}.${k}` : k
    if (obj[k] && typeof obj[k] === 'object' && !Array.isArray(obj[k])) {
      keys = keys.concat(flattenKeys(obj[k], fullKey))
    } else {
      keys.push(fullKey)
    }
  }
  return keys
}

// Helper: Get value by flattened path
function getValueByPath(obj, path) {
  return path.split('.').reduce((o, k) => o ? o[k] : undefined, obj)
}

// Copy per JSON
const copyDiff = async (idx) => {
  const text = JSON.stringify(diffResults.value[idx], null, 2)
  await navigator.clipboard.writeText(text)
  copied.value[idx] = true
  setTimeout(() => copied.value[idx] = false, 1500)
}
</script> -->

<style scoped>
pre {
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
