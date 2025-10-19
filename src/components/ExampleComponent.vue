<template>
  <div>
    <p>{{ title }}</p>
    <ul>
      <li v-for="todo in todos" :key="todo.id" @click="increment">
        {{ todo.id }} - {{ todo.content }}
      </li>
    </ul>
    <p>{{$t('EC_COUNT')}} {{ todoCount }} / {{ meta.totalCount }}</p>
    <p>{{$t('EC_ACTIVE_LABEL')}} {{ active ? 'yes' : 'no' }}</p>
    <p>{{$t('EC_CLICKS')}} {{ clickCount }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { Todo, Meta } from './models';
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

interface Props {
  title: string;
  todos?: Todo[];
  meta: Meta;
  active: boolean;
}
const props = withDefaults(defineProps<Props>(), {
  todos: () => [],
});

const clickCount = ref(0);
function increment() {
  clickCount.value += 1;
  return clickCount.value;
}

const todoCount = computed(() => props.todos.length);

</script>
