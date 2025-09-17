<template>
  <div class="h-screen flex flex-col bg-gray-100 w-screen">
    <!-- Header -->
    <header class="bg-gray-800 text-white flex justify-between items-center px-4 sm:px-6 py-3">
      <div class="flex items-center gap-3">
        <!-- Mobile Menu Button -->
        <button @click="sidebarOpen = !sidebarOpen" class="sm:hidden p-2 rounded bg-gray-700">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
        <div class="font-bold text-lg">TaskManager</div>
      </div>

      <div class="flex-1 max-w-md w-full mx-4 sm:mx-6">
        <input 
          type="text" 
          placeholder="Search tasks..."
          class="w-full px-3 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div class="flex items-center gap-3">
        <span class="hidden sm:inline">Asif</span>
        <img src="https://via.placeholder.com/35" alt="profile" class="w-9 h-9 rounded-full border border-gray-300"/>
      </div>
    </header>

    <div class="flex flex-1 overflow-hidden">
      <!-- Sidebar -->
      <aside
        :class="[
          'bg-gray-900 text-gray-200 flex-shrink-0 transition-transform duration-300',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
          'sm:translate-x-0 sm:w-60 w-64 fixed sm:static h-full z-50'
        ]"
      >
        <nav class="mt-4 sm:mt-6">
          <ul>
            <li>
              <router-link to="/" class="block px-4 sm:px-6 py-3 hover:bg-gray-700">Dashboard</router-link>
            </li>
            <li>
              <router-link to="/kanban" class="block px-4 sm:px-6 py-3 hover:bg-gray-700">My Board</router-link>
            </li>
            <li>
              <router-link to="/teams" class="block px-4 sm:px-6 py-3 hover:bg-gray-700">Teams</router-link>
            </li>
            <li>
              <router-link to="/settings" class="block px-4 sm:px-6 py-3 hover:bg-gray-700">Settings</router-link>
            </li>
            <li>
              <router-link to="/edit" class="block px-4 sm:px-6 py-3 hover:bg-gray-700">Edit</router-link>
            </li>
          </ul>
        </nav>
      </aside>

      <!-- Overlay for mobile -->
      <div 
        v-if="sidebarOpen" 
        class="fixed inset-0 bg-black bg-opacity-30 sm:hidden"
        @click="sidebarOpen = false"
      ></div>

      <!-- Main Content -->
      <main class="flex-1 p-4 sm:p-6 overflow-y-auto">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const sidebarOpen = ref(false)
</script>
