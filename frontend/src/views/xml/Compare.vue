<template>
  <div class="max-w-5xl mx-auto p-6 space-y-6">
    <h2 class="text-2xl font-bold mb-4 text-gray-800">XML Compare</h2>

    <!-- Number of XMLs -->
    <div class="flex items-center gap-2 mb-4">
      <label>Number of XMLs:</label>
      <input type="number" min="2" v-model.number="numXMLs" class="w-16 p-1 border rounded" />
      <button @click="generateXMLInputs" class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">Set</button>
    </div>

    <!-- XML Input Boxes -->
    <div v-for="(xml, index) in xmlInputs" :key="index" class="mb-4">
      <h3 class="font-semibold">XML {{ index + 1 }}</h3>
      <textarea v-model="xmlInputs[index]" placeholder="Paste XML here..."
                class="w-full h-32 p-2 border rounded resize-none"></textarea>
    </div>

    <!-- Compare Button -->
    <div class="text-center">
      <button @click="compareXMLs" class="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600">
        Compare
      </button>
    </div>

    <!-- Output -->
    <div v-if="outputXMLs.length" class="mt-6">
      <h3 class="font-semibold mb-2">Differences Highlighted:</h3>
      <div v-for="(out, idx) in outputXMLs" :key="idx" class="relative mb-4">
        <button @click="copyOutput(out)"
                class="absolute top-2 right-2 px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600 text-sm">
          Copy XML {{ idx + 1 }}
        </button>
        <pre class="overflow-x-auto bg-gray-50 text-gray-900 p-4 rounded">{{ out }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { XMLParser, XMLBuilder } from 'fast-xml-parser'

const numXMLs = ref(2)
const xmlInputs = ref(['', ''])
const outputXMLs = ref([])

const generateXMLInputs = () => {
  xmlInputs.value = Array(numXMLs.value).fill('')
}

const compareObjects = (objs) => {
  // Recursively mark differences in objects
  const allKeys = Array.from(new Set(objs.flatMap(obj => Object.keys(obj || {}))))
  const resultObjs = objs.map(obj => ({}))

  allKeys.forEach(key => {
    const values = objs.map(o => o ? o[key] : undefined)
    const allEqual = values.every(v => JSON.stringify(v) === JSON.stringify(values[0]))
    objs.forEach((o, i) => {
      if (!o) return
      if (!allEqual) {
        resultObjs[i][key] = o[key] // keep value if different
      }
    })
  })
  return resultObjs
}

const compareXMLs = () => {
  const parser = new XMLParser({ ignoreAttributes: false })
  const builder = new XMLBuilder({ format: true, ignoreAttributes: false })

  try {
    const objs = xmlInputs.value.map(x => parser.parse(x))
    const diffObjs = compareObjects(objs)
    outputXMLs.value = diffObjs.map(o => builder.build(o))
  } catch (err) {
    console.error(err)
    outputXMLs.value = ['Invalid XML']
  }
}

const copyOutput = async (text) => {
  if (!text) return
  await navigator.clipboard.writeText(text)
}
</script>
