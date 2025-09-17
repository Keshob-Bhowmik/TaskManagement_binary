import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../components/Layout.vue'
import Dashboard from '../views/Dashboard.vue'
import Kanban from '../views/Kanban.vue'
import Teams from '../views/Teams.vue'
import Settings from '../views/Settings.vue'
import Edit from '../views/Edit.vue'

const routes = [
  {
    path: '/',
    component: Layout,
    children: [
      { path: '', name: 'Dashboard', component: Dashboard },
      { path: 'kanban', name: 'Kanban', component: Kanban },
      { path: 'teams', name: 'Teams', component: Teams },
      { path: 'settings', name: 'Settings', component: Settings },
      { path: 'edit', name: 'Edit', component: Edit }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
