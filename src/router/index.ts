import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import Registrar from '../views/productos/Registrar.vue'

const routes = [
  {
    path: '/dashboard',
    component: DashboardView,
    children: [
      { path: 'registrar', component: Registrar },
      // agrega aquí tus otras vistas:
      // { path: "actualizar", component: Actualizar },
      // { path: "eliminar", component: Eliminar },
      // { path: "consultar", component: Consultar },
    ],
  },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
