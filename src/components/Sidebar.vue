<template>
  <aside class="sidebar">
    <h3 class="title">📦 Módulo 1</h3>
    <nav>
      <section>
        <h3 class="section-title">Productos</h3>
        <ul>
          <li><router-link to="/dashboard/registrar">Registrar</router-link></li>
          <li><router-link to="/dashboard/actualizar">Actualizar</router-link></li>
          <li><router-link to="/dashboard/eliminar">Eliminar</router-link></li>
          <li><router-link to="/dashboard/consultar">Consultar</router-link></li>
        </ul>
      </section>

      <section>
        <h3 class="section-title">Inventario</h3>
        <ul>
          <li><router-link to="/dashboard/ver">Ver</router-link></li>
          <li><router-link to="/dashboard/stock-bajo">Stock Bajo</router-link></li>
          <li><router-link to="/dashboard/movimiento">Movimiento</router-link></li>
          <li><router-link to="/dashboard/historial">Historial</router-link></li>
        </ul>
      </section>
    </nav>
  </aside>
</template>

<script setup>
// Este componente no necesita lógica aún
</script>

<style scoped>
.dashboard {
  display: flex;
  min-height: 100vh;
  background-color: #f5f5f5;
}

.main-content {
  flex: 1;
  margin-left: 240px; /* ancho del sidebar */
  padding: 2rem;
  background-color: #ffffff;
  overflow-y: auto;
  min-height: 100vh;
}
</style>
