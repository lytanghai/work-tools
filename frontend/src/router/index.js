import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import KHQR from '../views/KHQR.vue'
import JSONFormatter from '../views/JSONFormatter.vue'
import XMLFormatter from '../views/XMLFormatter.vue'
import Checklist from '../views/Checklist.vue'
import DashboardLayout from '../layouts/DashboardLayout.vue'

import Beautify from '../views/json/Beautify.vue'
import Compare from '../views/json/Compare.vue'
import Format from '../views/json/Format.vue'

import BeautifyXML from '../views/xml/Beautify.vue'
import CompareXML from '../views/xml/Compare.vue'
import FormatXML from '../views/xml/Format.vue'

import CreateCheckList from '../views/checklist/CreateCheckList.vue'
import ViewCheckList from '../views/checklist/ViewCheckList.vue'

const routes = [
  {
    path: '/',
    component: DashboardLayout,  // wrap all pages in dashboard layout
    children: [
      { path: '', name: 'Home', component: Home },
      { path: 'khqr', name: 'KHQR', component: KHQR },
      { path: 'json', name: 'JSONFormatter', component: JSONFormatter },
      { path: 'json/beautify', name: 'Beautify', component: Beautify },
      { path: 'json/compare', name: 'Compare', component: Compare },
      { path: 'json/format', name: 'Format', component: Format },

      { path: 'xml', name: 'XMLFormatter', component: XMLFormatter },
      { path: 'xml/beautify', name: 'BeautifyXML', component: BeautifyXML },
      { path: 'xml/compare', name: 'CompareXML', component: CompareXML },
      { path: 'xml/format', name: 'FormatXML', component: FormatXML },
      { path: 'create-checklist', name: 'CreateCheckList', component: CreateCheckList },
      { path: 'view-checklist', name: 'ViewCheckList', component: ViewCheckList },
    ],
  },
] 

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router