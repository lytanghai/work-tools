<template>
    <div class="max-w-6xl mx-auto p-6 space-y-6">
        <h2 class="text-2xl font-bold mb-6">Project Checklists</h2>

        <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold"></h2>
            <button @click="creatingProject"
                class="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition">
                Create New Project
            </button>
        </div>

        <!-- Projects Table -->
        <table class="w-full border border-gray-300 table-auto rounded overflow-hidden">
            <thead class="bg-gray-100">
                <tr>
                    <th class="border px-4 py-2 text-center">Project Name</th>
                    <th class="border px-4 py-2 text-center">Services</th>
                    <th class="border px-4 py-2 text-center">Configs</th>
                    <th class="border px-4 py-2 text-center">Actions</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="project in projects" :key="project.id" class="hover:bg-gray-50">
                    <td class="border px-4 py-4  text-center">{{ project.name }}</td>
                    <td class="border px-4 py-4  text-center">
                        <ul class="list-disc pl-5 ">
                            ****
                        </ul>
                    </td>
                    <td class="border px-4 py-2">
                        <ul class="list-disc pl-5  text-center">
                            ****
                        </ul>
                    </td>

                    <td class="px-2 py-2 flex justify-center gap-2">
                        <button @click="viewProject(project)"
                            class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition">View</button>
                        <button @click="editProject(project)"
                            class="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition">Edit</button>
                        <button @click="deleteProject(project.id)"
                            class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition">Delete</button>
                    </td>

                </tr>
            </tbody>
        </table>

        <!-- Edit Modal -->
        <div v-if="editingProject" class="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
            <div class="bg-white rounded-lg p-6 w-11/12 max-w-7xl shadow-lg overflow-auto max-h-[90vh]">
                <h3 class="text-xl font-semibold mb-4">Edit Project: {{ editingProject.name }}</h3>

                <div class="space-y-4">
                    <!-- Project Name -->
                    <div>
                        <label class="font-semibold">Project Name</label>
                        <input v-model="editingProject.name" class="border p-2 rounded w-full" />
                    </div>

                    <!-- Services -->
                    <div>
                        <label class="font-semibold">Services</label>
                        <div v-for="(s, index) in editingProject.services" :key="index"
                            class="flex gap-2 mb-2 items-center">
                            <input v-model="s.serviceName" class="border p-1 rounded flex-1"
                                placeholder="Service Name" />
                            <input v-model="s.featureBranch" class="border p-1 rounded flex-1"
                                placeholder="Feature Branch" />
                            <input v-model="s.localBranch" class="border p-1 rounded flex-1"
                                placeholder="Local Branch" />
                            <button @click="removeService(index)"
                                class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition">Remove</button>
                        </div>
                        <button @click="addServiceEdit"
                            class="bg-blue-500 text-white px-4 py-1 rounded mt-2 hover:bg-blue-600 transition">Add
                            Service</button>
                    </div>

                    <!-- Configs -->
                    <div>
                        <label class="font-semibold">Configs</label>
                        <div v-for="(c, index) in sortedEditingConfigs" :key="index"
                            class="flex gap-2 mb-2 items-center">
                            <select v-model="c.type" class="border p-1 rounded w-1/4">
                                <option value="vault">Vault</option>
                                <option value="properties">Properties</option>
                                <option value="script">Script</option>
                            </select>
                            <input v-model="c.key" placeholder="Key" class="border p-1 rounded flex-1" />
                            <input v-model="c.value" placeholder="Value" class="border p-1 rounded flex-1" />
                            <input v-model.number="c.priority" type="number" placeholder="Priority"
                                class="border p-1 rounded w-24" min="1" />
                            <button @click="removeConfig(index)"
                                class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition">Remove</button>
                        </div>
                        <button @click="addConfigEdit"
                            class="bg-blue-500 text-white px-4 py-1 rounded mt-2 hover:bg-blue-600 transition">Add
                            Config</button>
                    </div>

                    <!-- Action Buttons -->
                    <div class="flex justify-end gap-2 mt-4">
                        <button @click="editingProject = null"
                            class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition">Cancel</button>
                        <button @click="updateProject"
                            class="bg-green-500 px-4 py-2 text-white rounded hover:bg-green-600 transition">Save</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- View Modal -->
        <div v-if="viewingProject" class="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
            <div class="bg-white rounded-lg p-6 w-11/12 max-w-7xl shadow-lg overflow-auto max-h-[90vh]">
                <h3 class="text-xl font-semibold mb-4">View Project: {{ viewingProject.name }}</h3>

                <div class="space-y-4">
                    <!-- Project Name -->
                    <div>
                        <label class="font-semibold">Project Name</label>
                        <input v-model="viewingProject.name" class="border p-2 rounded w-full" readonly />
                    </div>

                    <!-- Services -->
                    <div>
                        <label class="font-semibold">Services</label>
                        <div v-for="(s, index) in viewingProject.services" :key="index"
                            class="flex gap-2 mb-2 items-center">
                            <input v-model="s.serviceName" class="border p-1 rounded flex-1" placeholder="Service Name"
                                readonly />
                            <input v-model="s.featureBranch" class="border p-1 rounded flex-1"
                                placeholder="Feature Branch" readonly />
                            <input v-model="s.localBranch" class="border p-1 rounded flex-1" placeholder="Local Branch"
                                readonly />
                        </div>
                    </div>

                    <!-- Configs -->
                    <div>
                        <label class="font-semibold">Configs</label>
                        <div v-for="(c, index) in viewingProject.configs.sort((a, b) => a.priority - b.priority)"
                            :key="index" class="flex gap-2 mb-2 items-center">
                            <select v-model="c.type" class="border p-1 rounded w-1/4" disabled>
                                <option value="vault">Vault</option>
                                <option value="properties">Properties</option>
                                <option value="script">Script</option>
                            </select>
                            <input v-model="c.key" placeholder="Key" class="border p-1 rounded flex-1" readonly />
                            <input v-model="c.value" placeholder="Value" class="border p-1 rounded flex-1" readonly />
                            <input v-model.number="c.priority" type="number" class="border p-1 rounded w-24" readonly />
                        </div>
                    </div>

                    <!-- Close Button -->
                    <div class="flex justify-end mt-4">
                        <button @click="viewingProject = null"
                            class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition">Close</button>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const projects = ref([])
const editingProject = ref(null)
const viewingProject = ref(null)

const creatingProject = () => {
    router.push('/create-checklist')
}

const fetchProjects = async () => {
    try {
        const res = await fetch('/api/projects')
        projects.value = await res.json()
    } catch (e) {
        console.error(e)
        alert('Failed to fetch projects')
    }
}
const truncate = (text, length = 50) => {
    if (!text) return ''
    return text.length > length ? text.slice(0, length) + '...' : text
}
onMounted(fetchProjects)

const viewProject = (project) => {
    viewingProject.value = JSON.parse(JSON.stringify(project))
}

const editProject = (project) => {
    editingProject.value = JSON.parse(JSON.stringify(project))
}

// computed sorted configs for Edit modal
const sortedEditingConfigs = computed(() => {
    if (!editingProject.value) return []
    return [...editingProject.value.configs].sort((a, b) => a.priority - b.priority)
})

// Services Edit
const addServiceEdit = () => {
    editingProject.value.services.push({ serviceName: '', featureBranch: '', localBranch: '' })
}

const removeService = (index) => {
    editingProject.value.services.splice(index, 1)
}

// Configs Edit
const addConfigEdit = () => {
    editingProject.value.configs.push({ type: '', key: '', value: '', priority: 1 })
}

const removeConfig = (index) => {
    editingProject.value.configs.splice(index, 1)
}

// Update Project
const updateProject = async () => {
    try {
        const res = await fetch(`/api/projects/${editingProject.value.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(editingProject.value)
        })
        if (!res.ok) {
            const err = await res.json()
            return alert('Error: ' + err.error)
        }
        editingProject.value = null
        fetchProjects()
    } catch (e) {
        console.error(e)
        alert('Failed to update project')
    }
}

// Delete Project
const deleteProject = async (id) => {
    if (!confirm('Are you sure to delete this project?')) return
    try {
        const res = await fetch(`/api/projects/delete/${id}`, { method: 'POST' })
        if (!res.ok) {
            const err = await res.json()
            return alert('Error: ' + err.error)
        }
        fetchProjects()
    } catch (e) {
        console.error(e)
        alert('Failed to delete project')
    }
}
</script>
