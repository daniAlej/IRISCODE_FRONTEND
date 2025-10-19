<template>
  <div class="createBlockContainer">
    <q-card>
      <q-card-section>
        <div class="text-h6">PRINT</div>
      </q-card-section>
      <q-card-section class="q-pt-none">
        <div class="q-pa-md">
          <div class="row">
            <!-- Crear un componente que permita mediante selects o inputs el valor del parametro -->


            <div class="col">
              <div class="parametro">
                <label for="">{{$t('COPCB_PARAM_VARIABLE_OUTPUT')}}</label>
                <InputOrVariableCodeBlockComponent variableCodeBlockName="selecciona variable" :hasFocus="true"
                  @emitUpdatedData="(updatedData) => handleUpdatedParameter(updatedData)" />
              </div>
            </div>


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
import { useI18n } from 'vue-i18n'
export interface TCreateCodeBlockProps {
  parentCodeBlockType: ECodeBlockTypes
  lineNumber: number
}
//Props
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = withDefaults(defineProps<TCreateCodeBlockProps>(), {lineNumber: 1});



//Data
const { t } = useI18n()
// const keyBoardHandlerStore = useKeyBoardHandlerStore();
// const webSpeechApiStore = useWebSpeechApiStore();


const inputVariable = ref<string>('')
const webSpeechApiStore = useWebSpeechApiStore();
const keyBoardHandlerStore = useKeyBoardHandlerStore();

const parameterInput = ref<TInputOrVariableReturnValue>({
  inputTypeOption: undefined,
  inputVariableOption: undefined,
  inputTextOption: undefined,
})



//Methods

const handleUpdatedParameter = (updatedData: TInputOrVariableReturnValue) => {
  console.log('handleUpdatedParameter1')
  console.log('updatedData')
  console.log(updatedData)
  parameterInput.value = updatedData
}
function handleEscapeKey(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    webSpeechApiStore.cancel()
    webSpeechApiStore.speak(t('COPCP_SPK_BLOCK_CANCELLED')) // “Creación del bloque cancelada”
    emit('cancelBlockCreation')
  }
}
const confirmBlockCreation = () => {
  // console.log('confirmBlockCreation')
  // console.log('inputVariable.value')
  // console.log(inputVariable.value)

  let outputCodeBlockParamsInput = {
    // variableName:
    //   { id: 3, label: 'Variable', value: 'MainFile', paramDirection: 'input' }, //definir el value esperado por el tipo de variable
    // outputType:
    //   { id: 4, label: 'Output type', value: 'text', paramDirection: 'input' }, //definir el value esperado por el tipo de variable
    variableNameParam:
      { id: 3, label: t('COPCB_SCRIPT_METODO_CBC_VAR'), value: inputVariable.value, paramDirection: 'input' }, //definir el value esperado por el tipo de variable
    outputTypeParam:
      { id: 4, label: t('COPCB_SCRIPT_METODO_CBC_TYPE'), value: 'variable', paramDirection: 'input' }, //definir el value esperado por el tipo de variable
  }

  if (parameterInput.value.inputTypeOption?.dataOptionType == EDataOptionsTypes.VARIABLE_INPUT) {
    console.log('EDataOptionsTypes.VARIABLE_INPUT')
    if (parameterInput.value.inputVariableOption) {
      console.log('parameterInput.value.inputVariableOption')
      console.log(parameterInput.value.inputVariableOption)
      outputCodeBlockParamsInput.variableNameParam.value = parameterInput.value.inputVariableOption.variableName
    }
  }
  else if (parameterInput.value.inputTypeOption?.dataOptionType == EDataOptionsTypes.DATA_VALUE_INPUT) {
    console.log('Elseeeee')
    if (parameterInput.value.inputTextOption) {
      outputCodeBlockParamsInput.variableNameParam.value = parameterInput.value.inputTextOption
    }

  }

  let newOutput = new OutputCodeBlock(
    {
      parentCodeBlockType: ECodeBlockTypes.ROOT,
      outputCodeBlockParams: outputCodeBlockParamsInput
    }
  )
  emit('codeBlockCreated', newOutput)
  webSpeechApiStore.speak(t('COPCP_SPK_CREATE_PRINT_CONFIRMED', { line: String(props.lineNumber)}))
  emit('cancelBlockCreation')
}


//Emits
const emit = defineEmits<{
  (e: 'codeBlockCreated', codeBlockData: TCodeBlock): void
  (e: 'cancelBlockCreation'):void
}>()


//#region watchers



//#endregion watchers

//#region Lifecycle Hooks
// Conectar al WebSocket cuando el componente se monta
onMounted(() => {
  webSpeechApiStore.speak(t('COPCP_SPK_CREATE_PRINT'))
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
//#endregion Lifecycle Hooks

</script>

<script lang="ts">
import { OutputCodeBlock } from 'src/constants/CodeBlockDefinitions';
import { ECodeBlockTypes, TCodeBlock, TInputOrVariableReturnValue, EDataOptionsTypes } from 'src/types/CustomTypes';
import { defineComponent, onMounted,onUnmounted, ref } from 'vue'
import InputOrVariableCodeBlockComponent from './InputOrVariableCodeBlockComponent.vue';
import { useKeyBoardHandlerStore } from 'src/stores/keyboard-handler-store';
import { useWebSpeechApiStore } from 'src/stores/speech-synthesis-store';


export default defineComponent({
  name: 'CreateOutputCodeBlockComponent'
})
</script>

<style>
.createBlockContainer {
  display: block;

}
</style>
