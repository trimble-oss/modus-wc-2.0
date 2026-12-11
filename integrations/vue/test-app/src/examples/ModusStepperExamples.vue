<template>
  <div>
    <h3>Modus Stepper</h3>
    <ModusWcStepper v-if="isLoaded"
      orientation="horizontal"
      :steps="steps"
    />
    <div v-else>Loading stepper...</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ModusWcStepper } from '@trimble-oss/moduswebcomponents-vue';
import type { IStep } from '@trimble-oss/moduswebcomponents';

const isLoaded = ref(false);
const steps = ref<IStep[]>([]);

onMounted(async () => {
  // Simulate loading delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  steps.value = [
    { label: 'Step 1', state: 'completed' },
    { label: 'Step 2', state: 'active' },
    { label: 'Step 3', state: 'pending' },
    { label: 'Step 4', content: '🚀' },
  ];
  
  isLoaded.value = true;
});
</script> 