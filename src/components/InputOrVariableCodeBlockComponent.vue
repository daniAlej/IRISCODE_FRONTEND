<template>
  <div class="variableCodeBlockContainer">
    <div class="variableCodeBlockName">
      <CustomAutoCompleteComponent :customAutocompleteName="'input' + variableCodeBlockName"
        :inputOptions="inputDataOptionsDefinition"
        :hasFocus="hasFocus && selectVariableCodeBlockControls.inputTypeFocus"
        @emitSelectedOption="(selectedOption) => handleSelectedInputTypeOption(selectedOption)" />
      <label for="">{{$t('IOVCBC_ENTER_VALUE')}}</label>
      <CustomInput
  ref="inputNumberRef"
  v-model="inputNumberModel"
  :hasFocus="hasFocus && selectVariableCodeBlockControls.inputNumerFocus"
  :selectOnFocus="true"
  @input="handleInputChange"
  @enter="handleInputEnter"
/>
      
      <CustomAutoCompleteComponent :customAutocompleteName="variableCodeBlockName"
        ref="variableSelectRef"
        :inputOptions="variablesToTCustomSelectDataOptions"
        :hasFocus="hasFocus && selectVariableCodeBlockControls.variableFocus"
        @emitSelectedOption="(selectedOption) => handleSelectedVariableOption(selectedOption)" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
//#region Props
export interface TVariableCodeBlockProps {
  variableCodeBlockName: string;
  hasFocus: boolean;
}

export interface TSelectVariableCodeBlockControls {
  inputTypeFocus: boolean;
  inputNumerFocus: boolean;
  variableFocus: boolean;
  activeIndex: number;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = withDefaults(defineProps<TVariableCodeBlockProps>(), {

});

//#endregion Props

//#region Data
const { t } = useI18n()
const workspaceStore = useWorkspaceStore();

const keyBoardHandlerStore = useKeyBoardHandlerStore();

const tts = useWebSpeechApiStore()
const inputNumberRef = ref<HTMLInputElement|null>(null)

const inputNumberModel = ref<string>('');
const variableSelectRef = ref<any>(null) 

const selectVariableCodeBlockControls = ref<TSelectVariableCodeBlockControls>({
  inputTypeFocus: true,
  inputNumerFocus: false,
  variableFocus: false,
  activeIndex: 0
})

const inputData = ref<TInputOrVariableReturnValue>({
  inputTypeOption: undefined,
  inputVariableOption: undefined,
  inputTextOption: undefined,
});

let speakTimer: number | null = null
const muteKeypressUntil = ref(0)

//#endregion Data

//#region Methods
// Hablar de forma confiable: cancela, espera un instante y habla
function safeSpeak(text: string, delay = 150) {
  if (speakTimer) clearTimeout(speakTimer)
  tts.cancel()
  // silencia la lectura de teclas unos ms para evitar colisiones
  muteKeypressUntil.value = Date.now() + 350
  speakTimer = window.setTimeout(() => tts.speak(text), delay)
}


const handleSelectedInputTypeOption = async (selectedOption: TCustomSelectDataOption) => {
  console.log('selectedOption in parent')
  console.log(selectedOption)
  const selectedInputType = selectedOption
  inputData.value.inputTypeOption = selectedInputType;

  console.log('7777777777777777777777')
  console.log('selectedOption')
  console.log(selectedOption)

  emit('emitUpdatedData', inputData.value)
  /* si la opción elegida es ‘entrada de datos’ … */
  if (selectedOption.dataOptionType === EDataOptionsTypes.DATA_VALUE_INPUT) {
    /* 1️⃣ actualiza los flags para que el input quede “activo” */
    selectVariableCodeBlockControls.value.inputTypeFocus  = false
    selectVariableCodeBlockControls.value.inputNumerFocus = true
    selectVariableCodeBlockControls.value.variableFocus   = false
    selectVariableCodeBlockControls.value.activeIndex     = 1
    //Cambio para que el input se muestr
    inputData.value.inputTextOption = inputNumberModel.value
    inputData.value.inputVariableOption = undefined

    /* 2️⃣ espera al siguiente tick y da foco */
    await nextTick()
    inputNumberRef.value?.focus()
    safeSpeak('Ingrese valor')  // antes: tts.speak(...)
  }
  else if (selectedOption.dataOptionType === EDataOptionsTypes.VARIABLE_INPUT){
    // ➜ Foco al selector de variables
    selectVariableCodeBlockControls.value.inputTypeFocus  = false
    selectVariableCodeBlockControls.value.inputNumerFocus = false
    selectVariableCodeBlockControls.value.variableFocus   = true
    selectVariableCodeBlockControls.value.activeIndex     = 2
    inputData.value.inputTextOption = undefined
    await nextTick()
    // Si tu CustomAutoComplete expone focus():
    variableSelectRef.value?.focus?.()
    // Si no expone método, igual hará focus por :hasFocus true en el nextTick
    safeSpeak(t('IOVCBC_SPK_VARIABLE_SELECTED') || 'Seleccione variable')
  }
}

const handleSelectedVariableOption = (selectedOption: TCustomSelectDataOption) => {
  console.log('selectedOption in parent')
  console.log(selectedOption)
  const selectedInputVariable = selectedOption.tag as TVariable;
  inputData.value.inputVariableOption = selectedInputVariable;
  emit('emitUpdatedData', inputData.value)
}

function speakInput (e: KeyboardEvent) {
  if (Date.now() < muteKeypressUntil.value) return
  // evita locución doble al presionar Enter o Tab
  if (e.key === 'Enter' || e.key === 'Tab') return
  tts.speak(e.key)
}
function handleInputChange() {
  // Guarda el texto digitado como "entrada de datos"
  inputData.value.inputTextOption = inputNumberModel.value
  // Limpia una posible variable seleccionada anteriormente
  inputData.value.inputVariableOption = undefined
  // Notifica al padre (IF)
  emit('emitUpdatedData', inputData.value)
}
function handleInputEnter(e: KeyboardEvent) {
  // Sólo cuando el tipo elegido es "entrada de datos"
  if (inputData.value.inputTypeOption?.dataOptionType === EDataOptionsTypes.DATA_VALUE_INPUT) {
    // sincroniza el modelo como texto (por si acaso)
    inputData.value.inputTextOption = inputNumberModel.value
    inputData.value.inputVariableOption = undefined
    emit('emitUpdatedData', inputData.value)

    // arma el mensaje y locútalo
    const head = t('IOVCBC_SPK_VALUE_ENTERED') || 'dato ingresado'  // i18n sugerida
    const val  = (inputNumberModel.value ?? '').toString().trim() || (t('CDCBC_SPK_EMPTY') || 'vacío')
    tts.cancel()
    tts.speak(`${head} ${val}`)
  }
}


//#endregion Methods

//#region Computed

const variablesToTCustomSelectDataOptions = computed(() => {
  const varsAsDataOptions = workspaceStore.currentFileVariables.map((variableItem, index) => {
    return {
      dataGuid: uuidv4(),
      dataIndex: index,
      dataViewLabel: variableItem.variableName,
      dataSpeechLabel: variableItem.variableName,
      dataDescription: variableItem.variableValue,
      hasTranslate: false,
      active: false,
      tag: variableItem
    }
  }) as TCustomSelectDataOption[]

  return varsAsDataOptions
})


//#endregion Computed

//#region Watchers


watch(
  () => keyBoardHandlerStore.currentEvent,
  (newValue, oldValue) => {
    if (newValue.eventName != 'nullEvent' && props.hasFocus) {  //TODO: verificar si se necesita un hasFocus en el dialog

      if (newValue.eventName == 'PageUp' && selectVariableCodeBlockControls.value.inputNumerFocus) {
        console.log('PageUp event')
        if (selectVariableCodeBlockControls.value.activeIndex == 0) {
          selectVariableCodeBlockControls.value.inputTypeFocus = false;
          selectVariableCodeBlockControls.value.inputNumerFocus = true;
          selectVariableCodeBlockControls.value.variableFocus = false;
          selectVariableCodeBlockControls.value.activeIndex = 1;

        }
        else if (selectVariableCodeBlockControls.value.activeIndex == 1) {
          selectVariableCodeBlockControls.value.inputTypeFocus = false;
          selectVariableCodeBlockControls.value.inputNumerFocus = false;
          selectVariableCodeBlockControls.value.variableFocus = true;
          selectVariableCodeBlockControls.value.activeIndex = 2;

        }
        else if (selectVariableCodeBlockControls.value.activeIndex == 2) {
          selectVariableCodeBlockControls.value.inputTypeFocus = true;
          selectVariableCodeBlockControls.value.inputNumerFocus = false;
          selectVariableCodeBlockControls.value.variableFocus = false;
          selectVariableCodeBlockControls.value.activeIndex = 0;

        }


      }
    }
  }
)

//#endregion Watchers


//#region emits


const emit = defineEmits<{
  (e: 'emitUpdatedData', updatedData: TInputOrVariableReturnValue): void
}>()

//#endregion emits



</script>

<script lang="ts">

import { TCustomSelectDataOption, TInputOrVariableReturnValue, TVariable } from 'src/types/CustomTypes';
import { computed, defineComponent, ref, watch } from 'vue'
import CustomAutoCompleteComponent from './CustomAutoCompleteComponent.vue';
import { useWorkspaceStore } from 'src/stores/workspace-store';
import { v4 as uuidv4 } from 'uuid';
import { inputDataOptionsDefinition } from 'src/constants/InputDataOptionsDefinitions';
import { useKeyBoardHandlerStore } from 'src/stores/keyboard-handler-store';
import { nextTick} from 'vue'
import { useWebSpeechApiStore } from 'src/stores/speech-synthesis-store'
import { EDataOptionsTypes }         from 'src/types/CustomTypes'
import CustomInput from 'src/components/CustomInput.vue'

export default defineComponent({
  name: 'InputOrVariableCodeBlockComponent'
})
</script>

<style>
.variableCodeBlockContainer {
  display: flex;
  flex-direction: column;
}

.variableCodeBlockType {
  display: flex;
  flex-direction: column;
}

.variableCodeBlockName {
  display: flex;
  flex-direction: column;
  height: 300px;
}

.variableCodeBlockValue {
  display: flex;
  flex-direction: column;
}
</style>
