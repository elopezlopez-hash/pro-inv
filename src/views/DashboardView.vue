<template>
  <div class="dashboard">
    <Sidebar />
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import Sidebar from '../components/Sidebar.vue'
</script>

<style scoped>
.dashboard {
  display: flex;
  height: 100vh;
  overflow: hidden;
}
.main-content {
  flex: 1;
  padding: 2rem;
  background-color: #f5f5f5;
  overflow-y: auto;
}
.dashboard-layout {
  display: flex;
  width: 100%;
  min-height: 100vh;
  background-color: #f8f9fa;
}

.dashboard-content {
  flex: 1;
  margin-left: 240px;
  padding: 2rem;
  background-color: #ffffff;
  min-height: 100vh;
}
</style>
