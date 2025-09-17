<template>
  <div class="p-6 bg-gray-100 min-h-screen">
    <h1 class="text-3xl font-bold mb-6">Kanban Board</h1>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
      <!-- To Do -->
      <div class="bg-white rounded-xl shadow p-4">
        <h3 class="font-semibold text-lg mb-4">To Do</h3>
        <div class="space-y-3">
          <div class="bg-gray-100 p-3 rounded-lg shadow">Design Homepage</div>
          <div class="bg-gray-100 p-3 rounded-lg shadow">Database Setup</div>
        </div>
      </div>

      <!-- In Progress -->
      <div class="bg-white rounded-xl shadow p-4">
        <h3 class="font-semibold text-lg mb-4">In Progress</h3>
        <div class="space-y-3">
          <div class="bg-gray-100 p-3 rounded-lg shadow">API Development</div>
        </div>
      </div>

      <!-- Done -->
      <div class="bg-white rounded-xl shadow p-4">
        <h3 class="font-semibold text-lg mb-4">Done</h3>
        <div class="space-y-3">
          <div class="bg-gray-100 p-3 rounded-lg shadow">Project Setup</div>
        </div>
      </div>
    </div>

    <router-link 
      to="/" 
      class="mt-6 inline-block px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
    >
      Back to Dashboard
    </router-link>
  </div>
</template>

<script setup></script>
