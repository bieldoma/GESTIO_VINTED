<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { obtenerSalud } from './compartido/clienteHttp';

const estado = ref('carregant');
const error = ref('');

async function cargarEstado(): Promise<void> {
  try {
    const respuesta = await obtenerSalud();
    estado.value = respuesta.estado;
  } catch (fallo) {
    estado.value = 'error';
    if (fallo instanceof Error) {
      error.value = fallo.message;
    } else {
      error.value = 'Error desconegut';
    }
  }
}

onMounted(cargarEstado);
</script>

<template>
  <main class="mx-auto max-w-xl p-8 font-sans">
    <h1 class="mb-4 text-2xl font-bold">Gestió Vinted</h1>
    <p>Estat del servidor: {{ estado }}</p>
    <p v-if="error" class="mt-2 text-red-700">{{ error }}</p>
  </main>
</template>
