<template>
  <div class="createBlockContainer">
    <q-card>
      <q-card-section>
        <div class="text-h6">ELSE</div>
      </q-card-section>
      <q-card-section class="q-pt-none">
        <div class="q-pa-md">
          <div class="row">
            <!-- Crear un componente que permita mediante selects o inputs el valor del parametro -->

          </div>
        </div>
      </q-card-section>
      <q-card-actions align="right" class="bg-white text-teal">
        <q-btn color="secondary" label="OK" @click="confirmBlockCreation" />
      </q-card-actions>
    </q-card>

  </div>
</template>

<script setup lang="ts">
//import
import { useI18n } from 'vue-i18n'
export interface TCreateCodeBlockProps {
  parentCodeBlockType: ECodeBlockTypes
  lineNumber: number
}
//Props
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = withDefaults(defineProps<TCreateCodeBlockProps>(), {
lineNumber: 1
});



//Data
const { t } = useI18n()
const keyBoardHandlerStore = useKeyBoardHandlerStore();
const webSpeechApiStore = useWebSpeechApiStore();
const inputVariable = ref<string>('')
const inputOperator = ref<EVariablesDataTypes>(EVariablesDataTypes.INT)
const inputEvaluate = ref<number | string | boolean>(0)

//Methods

const confirmBlockCreation = () => {
  console.log('confirmBlockCreation')
  let newDeclare = new IfCodeBlock(
    {
      parentCodeBlockType: ECodeBlockTypes.ROOT,
      ifCodeBlockParams: {
        variableNameParam:
          { id: 3, label: 'Variable', value: inputVariable.value, paramDirection: 'input' }, //definir el value esperado por el tipo de variable
        operatorParam:
          { id: 4, label: 'Operador', value: inputOperator.value, paramDirection: 'input' },
        evaluateParam:
          { id: 4, label: 'Evaluar', value: inputEvaluate.value, paramDirection: 'input' }
      }
    }
  )
  console.log(newDeclare)
  emit('codeBlockCreated', newDeclare)
  webSpeechApiStore.speak(t(' CECBC_SPK_CREATE_ELSE_CONFIRMED', { line: String(props.lineNumber)}))
  emit('cancelBlockCreation')
}
function handleEscapeKey(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    webSpeechApiStore.cancel()
    webSpeechApiStore.speak(t('CECBC_SPK_BLOCK_CANCELLED')) // “Creación del bloque cancelada”
    emit('cancelBlockCreation')
  }
}


//Emits
const emit = defineEmits<{
  (e: 'codeBlockCreated', codeBlockData: TCodeBlock): void
  (e: 'cancelBlockCreation'):void
}>()

onMounted(() => {
  webSpeechApiStore.speak(t('CECBC_SPK_CREATE_ELSE'))
  window.addEventListener('keydown', handleEscapeKey)
  // Escuchar Ctrl+Alt+Enter
  const handleShortcut = (event: KeyboardEvent) => {
    if (event.ctrlKey && event.altKey && event.key === 'Enter') {
      event.preventDefault()
      confirmBlockCreation()
    }
  }
  window.addEventListener('keydown', handleShortcut)

  // Guardar la referencia para eliminar después
  onUnmounted(() => {
    window.removeEventListener('keydown', handleShortcut)
  })
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleEscapeKey)
})
</script>

<script lang="ts">
import { IfCodeBlock } from 'src/constants/CodeBlockDefinitions';
import { ECodeBlockTypes, TCodeBlock, EVariablesDataTypes } from 'src/types/CustomTypes';
import { defineComponent, onMounted, onUnmounted, ref } from 'vue'
import { useKeyBoardHandlerStore } from 'src/stores/keyboard-handler-store';
import { useWebSpeechApiStore } from 'src/stores/speech-synthesis-store';

export default defineComponent({
  name: 'CreateElseCodeBlockComponent'
})
</script>

<style>
.createBlockContainer {
  display: block;

}
</style>
