<template>
  <div class="p-6 bg-gray-100 min-h-screen">
    <h1 class="text-3xl font-bold mb-6">Dashboard</h1>

    <!-- Task summary cards -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <div class="bg-blue-500 text-white rounded-xl shadow p-6 flex flex-col items-center">
        <h2 class="text-xl font-semibold">To Do</h2>
        <span class="text-4xl font-bold mt-2">2</span>
      </div>
      <div class="bg-yellow-400 text-gray-900 rounded-xl shadow p-6 flex flex-col items-center">
        <h2 class="text-xl font-semibold">In Progress</h2>
        <span class="text-4xl font-bold mt-2">1</span>
      </div>
      <div class="bg-green-500 text-white rounded-xl shadow p-6 flex flex-col items-center">
        <h2 class="text-xl font-semibold">Done</h2>
        <span class="text-4xl font-bold mt-2">1</span>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="flex flex-wrap gap-3 mb-6">
      <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Create Task</button>
      <button class="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600">Update Task</button>
      <button class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">Delete Task</button>
    </div>

    <!-- Go to Kanban Button -->
    <router-link 
      to="/kanban" 
      class="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 inline-block"
    >
      Go to My Board
    </router-link>
  </div>
</template>

<script setup></script>
