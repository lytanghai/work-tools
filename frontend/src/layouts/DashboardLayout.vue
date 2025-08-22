<template>
  <div class="flex min-h-screen bg-gray-100">
    <!-- Sidebar -->
    <aside class="w-64 bg-gray-800 text-white flex flex-col">
      <div class="p-6 text-2xl font-bold border-b border-gray-700">Tools</div>
      <nav class="flex-1 px-4 py-6 space-y-2">

        <!-- KHQR -->
        <router-link class="block py-2 px-3 rounded hover:bg-gray-700 transition" to="/khqr">
          Decode KHQR
        </router-link>

        <router-link class="block py-2 px-3 rounded hover:bg-gray-700 transition" to="/view-checklist">
          Checklist
        </router-link>

        <div>
          <div @click="toggleSites"
            class="flex justify-between items-center cursor-pointer py-2 px-3 rounded hover:bg-gray-700 transition">
            Wing Sites
            <span>{{ siteOpen ? '▲' : '▼' }}</span>
          </div>
          <ul v-show="siteOpen" class="pl-4 mt-1 space-y-1">
            <a href="https://kibana-nonprod.wingbank.com:5601/app/discover#/?_g=(filters:!(),refreshInterval:(pause:!t,value:60000),time:(from:now-15m,to:now))&_a=(columns:!(),filters:!(),index:'95618019-16d7-411b-9f4e-e00249d501c4',interval:auto,query:(language:kuery,query:''),sort:!(!('@timestamp',desc)))"
              target="_blank" rel="noopener noreferrer" class="block py-1 px-3 rounded hover:bg-gray-700 transition">
              Kibana
            </a>
            <a href="http://10.123.0.11:8080/login?from=%2F" target="_blank" rel="noopener noreferrer"
              class="block py-1 px-3 rounded hover:bg-gray-700 transition">
              Jenkins
            </a>
            <a href="https://bitbucket.org/wingdev/workspace/repositories/" target="_blank" rel="noopener noreferrer"
              class="block py-1 px-3 rounded hover:bg-gray-700 transition">
              Bitbucket
            </a>

            <a href="https://wingmoney.atlassian.net/jira/software/projects/PCD/boards/654" target="_blank"
              rel="noopener noreferrer" class="block py-1 px-3 rounded hover:bg-gray-700 transition">
              Jira Board
            </a>
            <a href="http://wdc-kibana1.wingmoney.com:5601" target="_blank" rel="noopener noreferrer"
              class="block py-1 px-3 rounded hover:bg-gray-700 transition">
              Kibana [Prod]
            </a>

            <div>
              <div @click="toggleWing"
                class="flex justify-between items-center cursor-pointer py-2 px-3 rounded hover:bg-gray-700 transition">
                Wing Internal
                <span>{{ wingOpen ? '▲' : '▼' }}</span>
              </div>
              <ul v-show="wingOpen" class="pl-4 mt-1 space-y-1">
                <a href="https://wingdigital.com/auth/login?returnUrl=/dashboard" target="_blank" rel="noopener noreferrer"
                  class="block py-1 px-3 rounded hover:bg-gray-700 transition">
                  Wing Digital
                </a>
                <a href="https://webhelpdesk.wingbank.com.kh:8283/HomePage.do" target="_blank" rel="noopener noreferrer"
                  class="block py-1 px-3 rounded hover:bg-gray-700 transition">
                  Helpdesk
                </a>
                <a href="https://myoffice.wingbank.com.kh/login" target="_blank" rel="noopener noreferrer"
                  class="block py-1 px-3 rounded hover:bg-gray-700 transition">
                  My Wing Office
                </a>
                <a href="https://winguniversity.wingbank.com.kh" target="_blank" rel="noopener noreferrer"
                  class="block py-1 px-3 rounded hover:bg-gray-700 transition">
                  Wing University
                </a>
              </ul>
            </div>
          </ul>
        </div>

        <!-- JSON Formatter submenu -->
        <div>
          <div @click="toggleJson"
            class="flex justify-between items-center cursor-pointer py-2 px-3 rounded hover:bg-gray-700 transition">
            JSON Formatter
            <span>{{ jsonOpen ? '▲' : '▼' }}</span>
          </div>
          <ul v-show="jsonOpen" class="pl-4 mt-1 space-y-1">
            <router-link class="block py-1 px-3 rounded hover:bg-gray-700 transition" to="/json/beautify">
              Beautify
            </router-link>
            <router-link class="block py-1 px-3 rounded hover:bg-gray-700 transition" to="/json/compare">
              Compare
            </router-link>
            <router-link class="block py-1 px-3 rounded hover:bg-gray-700 transition" to="/json/format">
              Format
            </router-link>
          </ul>
        </div>

        <!-- XML Formatter submenu -->
        <div>
          <div @click="toggleXml"
            class="flex justify-between items-center cursor-pointer py-2 px-3 rounded hover:bg-gray-700 transition">
            XML Formatter
            <span>{{ xmlOpen ? '▲' : '▼' }}</span>
          </div>
          <ul v-show="xmlOpen" class="pl-4 mt-1 space-y-1">
            <router-link class="block py-1 px-3 rounded hover:bg-gray-700 transition" to="/xml/beautify">
              Beautify
            </router-link>
            <router-link class="block py-1 px-3 rounded hover:bg-gray-700 transition" to="/xml/compare">
              Compare
            </router-link>
            <router-link class="block py-1 px-3 rounded hover:bg-gray-700 transition" to="/xml/format">
              Format
            </router-link>
          </ul>
        </div>
      </nav>
    </aside>

    <!-- Main content -->
    <main class="flex-1 p-6">
      <!-- Topbar -->
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold text-gray-800"></h1>
        <div class="flex items-center space-x-4">
          <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">Settings</button>
          <button class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition">Profile</button>
        </div>
      </div>

      <!-- Page content -->
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const jsonOpen = ref(false)
const xmlOpen = ref(false)
const siteOpen = ref(false)
const wingOpen = ref(false)

const toggleJson = () => jsonOpen.value = !jsonOpen.value
const toggleXml = () => xmlOpen.value = !xmlOpen.value
const toggleSites = () => siteOpen.value = !siteOpen.value
const toggleWing = () => wingOpen.value = !wingOpen.value
</script>
