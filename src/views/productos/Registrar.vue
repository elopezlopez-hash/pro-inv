<template>
  <div class="registro-container">
    <h1>Registrar Producto</h1>

    <form @submit.prevent="registrarProducto">
      <div class="form-group">
        <label>Nombre del producto</label>
        <input v-model="producto.nombre" required />
      </div>

      <div class="form-group">
        <label>Descripción</label>
        <textarea v-model="producto.descripcion"></textarea>
      </div>

      <div class="form-group">
        <label>Precio de venta</label>
        <input type="number" v-model="producto.precio_venta" required />
      </div>

      <div class="form-group">
        <label>Cantidad</label>
        <input type="number" v-model="producto.cantidad" required />
      </div>

      <button type="submit">Registrar</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const producto = ref({
  nombre: '',
  descripcion: '',
  precio_venta: '',
  cantidad: '',
})

const registrarProducto = async () => {
  try {
    const response = await axios.post(
      'http://127.0.0.1:8000/almacen_electrico/productos',
      producto.value,
    )
    alert('✅ Producto registrado con éxito')
    console.log(response.data)
  } catch (error) {
    console.error('Error al registrar producto:', error)
    alert('❌ Ocurrió un error al registrar el producto')
  }
}
</script>

<style scoped>
.registro-container {
  max-width: 600px;
  margin: 0 auto;
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

input,
textarea {
  width: 100%;
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #ccc;
}

button {
  margin-top: 1rem;
  padding: 0.6rem 1.2rem;
  background-color: #007bff;
  border: none;
  color: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
}
button:hover {
  background-color: #0056b3;
}
</style>
