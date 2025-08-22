<template>
  <div class="max-w-4xl mx-auto p-6 space-y-6">
    <h2 class="text-2xl font-bold mb-4">Create Checklist Project</h2>

    <!-- Project Name -->
    <div>
      <label class="font-semibold">Project Name:</label>
      <input v-model="projectName" class="border p-2 rounded w-full" placeholder="Project A" />
    </div>

    <!-- Services -->
    <div>
      <h3 class="font-semibold mb-2">Services</h3>
      <div class="flex gap-2 mb-2">
        <input v-model="serviceInput.serviceName" placeholder="Service Name" class="border p-2 rounded flex-1" />
        <input v-model="serviceInput.featureBranch" placeholder="Feature Branch" class="border p-2 rounded flex-1" />
        <input v-model="serviceInput.localBranch" placeholder="Local Branch" class="border p-2 rounded flex-1" />
        <button @click="addService" class="bg-blue-500 text-white px-4 rounded">Add</button>
      </div>

      <ul>
        <li v-for="(s, index) in services" :key="index">
          {{ s.serviceName }} | {{ s.featureBranch }} | {{ s.localBranch }}
          <button @click="removeService(index)" class="ml-2 text-red-500 hover:underline">Remove</button>
        </li>
      </ul>
    </div>

    <!-- Configs -->
    <div>
      <h3 class="font-semibold mb-2">Configurations</h3>
      <div class="flex gap-2 mb-2">
        <select v-model="configInput.type" class="border p-2 rounded">
          <option value="">Select Type</option>
          <option value="vault">Vault</option>
          <option value="properties">Properties</option>
          <option value="script">Script</option>
        </select>
        <input v-model="configInput.key" placeholder="Key" class="border p-2 rounded flex-1" />
        <input v-model="configInput.value" placeholder="Value" class="border p-2 rounded flex-1" />
        <input v-model.number="configInput.priority" type="number" min="1" placeholder="Priority" class="border p-2 rounded w-24" />
        <button @click="addConfig" class="bg-blue-500 text-white px-4 rounded">Add</button>
      </div>

      <ul>
        <li v-for="(c, index) in sortedConfigs" :key="c.key + c.value">
          {{ c.type }} | {{ c.key }} | {{ c.value }} | Priority: {{ c.priority }}
          <button @click="removeConfig(index)" class="ml-2 text-red-500 hover:underline">Remove</button>
        </li>
      </ul>
    </div>

    <!-- Save -->
    <button @click="saveProject" class="bg-green-500 text-white px-6 py-2 rounded mt-4">Save Project</button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const projectName = ref('')
const services = ref([])
const configs = ref([])

const serviceInput = ref({ serviceName: '', featureBranch: '', localBranch: '' })
const configInput = ref({ type: '', key: '', value: '', priority: 1 })

// Services
const addService = () => {
  if (!serviceInput.value.serviceName) return
  services.value.push({ ...serviceInput.value })
  serviceInput.value = { serviceName: '', featureBranch: '', localBranch: '' }
}

const removeService = (index) => {
  services.value.splice(index, 1)
}

// Configs
const addConfig = () => {
  if (!configInput.value.type || !configInput.value.key || !configInput.value.value) return
  configs.value.push({ ...configInput.value })
  configInput.value = { type: '', key: '', value: '', priority: 1 }
}

const removeConfig = (index) => {
  configs.value.splice(index, 1)
}

// Sorted configs by priority
const sortedConfigs = computed(() => {
  return [...configs.value].sort((a, b) => a.priority - b.priority)
})

// Save project
const saveProject = async () => {
  if (!projectName.value) return alert("Project name is required!")

  const projectData = {
    name: projectName.value,
    services: services.value,
    configs: configs.value
  }

  try {
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(projectData),
    })

    if (!res.ok) {
      const err = await res.json()
      return alert("Error: " + err.error)
    }

    const saved = await res.json()
    alert(`✅ Project "${saved.name}" saved!`)
    // Optionally reset form
    projectName.value = ''
    services.value = []
    configs.value = []
  } catch (e) {
    console.error(e)
    alert("❌ Failed to save project")
  }
}
</script>
