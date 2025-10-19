<template>
  <q-page padding>
    <CodeEditorComponent :fileId='route.params.id as string' />
  </q-page>
</template>

<script lang="ts" setup>
import CodeEditorComponent from 'components/CodeEditorComponent.vue'
import { onMounted } from 'vue';
import { useRoute } from 'vue-router'

const route = useRoute()


onMounted(() => {
  console.log('ok page')
  console.log(route.params.id)

});
</script>
