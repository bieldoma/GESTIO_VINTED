import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import App from '../App.vue';

const definicionesRuta: RouteRecordRaw[] = [
  { path: '/', component: App },
];

export const rutas = createRouter({
  history: createWebHistory(),
  routes: definicionesRuta,
});
