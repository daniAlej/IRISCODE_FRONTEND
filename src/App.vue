<template>
  <!-- <div @keydown.prevent="handleKeyDown" @keyup="handleKeyUp"> -->
  <router-view />
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useKeyBoardHandlerStore } from './stores/keyboard-handler-store'

// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { onMounted, onUnmounted, watch } from 'vue'

//Data

const keyBoardHandlerStore = useKeyBoardHandlerStore();

const router = useRouter()

//methos
// const handleKeyDown = (event: KeyboardEvent) => {
//   keyBoardHandlerStore.handleKeyDown(event)
// }

// const handleKeyUp = (event: KeyboardEvent) => {
//   keyBoardHandlerStore.handleKeyUp(event)
// }

//LifeCycle hooks

onMounted(() => {
  window.addEventListener('keydown', keyBoardHandlerStore.handleKeyDown);
  window.addEventListener('keyup', keyBoardHandlerStore.handleKeyUp);
});

onUnmounted(() => {
  window.removeEventListener('keydown', keyBoardHandlerStore.handleKeyDown);
  window.removeEventListener('keyup', keyBoardHandlerStore.handleKeyUp);
});

//Watchers

watch(
  () => keyBoardHandlerStore.currentEvent,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (newValue, oldValue) => {
    if (newValue.eventName != 'nullEvent') {

      if (newValue.eventName == 'Home') {
        console.log('Home event')

        router.push('/explorer')

      }

    }
  }
)

</script>
