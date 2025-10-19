<template>
  <div class="createBlockContainer">
    <div class="createBlockHeader">
      <p><b>IF</b></p>
    </div>
    <div class="createBlockBody">
      <div class="createBlockBodyContainer">
        <div class="row">
          <!-- Crear un componente que permita mediante selects o inputs el valor del parametro -->

          <div class="col">
            <div class="parametro">
              <label for="">{{$t('CICBC_PARAM_1')}}</label>
              <!--  <input type="text" style="margin-right: 10px;" v-model="inputVariable"> -->
              <div class="selectVariableCodeBlockContainer">
                <InputOrVariableCodeBlockComponent variableCodeBlockName="selectvar1"
                  :hasFocus="createIfCodeBlockControls.parameter1Focus"
                  @emitUpdatedData="(updatedData) => handleUpdatedParameter1(updatedData)" />
              </div>
            </div>
          </div>
          <div class="col">
            <div class="parametro">
              <!-- <label for="">Operador</label> -->
              <!-- <input type="text" style="margin-right: 10px;" v-model="inputOperator"> -->
              <!-- <select name="" id="" @change="handleChangeDataType" v-model="inputOperator">
                  <option v-for="variableType in EVariablesTypes" :value="variableType.variableDataType"
                    :key="variableType.variableDataType">{{
                    variableType.label }}</option>
                </select> -->
              <SelectOperatorCodeBlockComponent operatorCodeBlockName="ifoperator"
                :hasFocus="createIfCodeBlockControls.operatorFocus" :operatorsType="EOperatorsTypes.RELATIONAL"
                @emitUpdatedData="(updatedData) => handleUpdatedOperator(updatedData)" />
            </div>
          </div>
          <div class="col">
            <div class="parametro">
              <label for="">{{$t('CICBC_PARAM_2')}}</label>
              <!-- <label for="">Evaluar</label>
              <input type="text" style="margin-right: 10px;" v-model="inputEvaluate"> -->
              <InputOrVariableCodeBlockComponent variableCodeBlockName="selectvar2"
                :hasFocus="createIfCodeBlockControls.parameter2Focus"
                @emitUpdatedData="(updatedData) => handleUpdatedParameter2(updatedData)" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="creteBlockFooter">
      <q-btn color="secondary" label="OK" @click="confirmBlockCreation" />
    </div>
  </div>
</template>

<script setup lang="ts">

import { useI18n } from 'vue-i18n'


//#region Props

export interface TCreateCodeBlockProps {
  parentCodeBlockType: ECodeBlockTypes
  lineNumber: number
}

export interface TCreateIfCodeBlockControls {
  parameter1Focus: boolean;
  operatorFocus: boolean;
  parameter2Focus: boolean;
  activeIndex: number;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = withDefaults(defineProps<TCreateCodeBlockProps>(),{lineNumber: 1});


//#region Props


//#region Data

const keyBoardHandlerStore = useKeyBoardHandlerStore();
const webSpeechApiStore = useWebSpeechApiStore();




const { t } = useI18n()
const createIfCodeBlockControls = ref<TCreateIfCodeBlockControls>({
  parameter1Focus: true,
  operatorFocus: false,
  parameter2Focus: false,
  activeIndex: 0,
})

const parameter1Input = ref<TInputOrVariableReturnValue>({
  inputTypeOption: undefined,
  inputVariableOption: undefined,
  inputTextOption: undefined,
})

const parameter2Input = ref<TInputOrVariableReturnValue>({
  inputTypeOption: undefined,
  inputVariableOption: undefined,
  inputTextOption: undefined,
})

const operatorInput = ref<TOperator>()

//#endregion Data

//#region Watchers


watch(
  () => keyBoardHandlerStore.currentEvent,
  (newValue, oldValue) => {
    if (newValue.eventName != 'nullEvent') {  //TODO: verificar si se necesita un hasFocus en el dialog
      if (newValue.eventName == 'Control+k') {
        console.log('Control+k event')
      }
      if (newValue.eventName == 'Tab' || newValue.eventName == 'Shift+Tab') {



        if (newValue.eventName == 'Tab') {
          createIfCodeBlockControls.value.activeIndex = createIfCodeBlockControls.value.activeIndex + 1;
          if (createIfCodeBlockControls.value.activeIndex > 3) {
            createIfCodeBlockControls.value.activeIndex = 0;
          }
        }
        else {
          createIfCodeBlockControls.value.activeIndex = createIfCodeBlockControls.value.activeIndex - 1;
          if (createIfCodeBlockControls.value.activeIndex < 0) {
            createIfCodeBlockControls.value.activeIndex = 2;
          }
        }

        if (createIfCodeBlockControls.value.activeIndex === 0) {
          //webSpeechApiStore.speak(t('CICBC_SPK_PARAM_1'))
          createIfCodeBlockControls.value.parameter1Focus = true;
          createIfCodeBlockControls.value.operatorFocus = false;
          createIfCodeBlockControls.value.parameter2Focus = false;
          announceParam1Focus()

        }
        else if (createIfCodeBlockControls.value.activeIndex === 1) {
          //webSpeechApiStore.speak(t('CICBC_SPK_OPERATOR'))
          createIfCodeBlockControls.value.parameter1Focus = false;
          createIfCodeBlockControls.value.operatorFocus = true;
          createIfCodeBlockControls.value.parameter2Focus = false;
          announceOperatorFocus()
        }
        else if (createIfCodeBlockControls.value.activeIndex === 2) {
          //webSpeechApiStore.speak(t('CICBC_SPK_PARAM_2'))
          createIfCodeBlockControls.value.parameter1Focus = false;
          createIfCodeBlockControls.value.operatorFocus = false;
          createIfCodeBlockControls.value.parameter2Focus = true;
          announceParam2Focus()
        }
      }
    }
  }
)

//#endregion Watchers


//Methods

const confirmBlockCreation = () => {
  
  console.log('confirmBlockCreation')
  let ifCodeBlockParamsInput = {
    variableNameParam:
      { id: 3, label: 'Variable', value: '', paramDirection: 'input' }, //definir el value esperado por el tipo de variable
    operatorParam:
      { id: 4, label: 'Operador', value: '', paramDirection: 'input' },
    evaluateParam:
      { id: 4, label: 'Evaluar', value: '', paramDirection: 'input' },
  } as IfCodeBlockParams

  console.log('parameter1Input.value')
  console.log(parameter1Input.value)
  console.log('parameter2Input.value')
  console.log(parameter2Input.value)
  console.log('operatorInput.value')
  console.log(operatorInput.value)

  if (parameter1Input.value.inputTypeOption?.dataOptionType == EDataOptionsTypes.VARIABLE_INPUT) {
    console.log('EDataOptionsTypes.VARIABLE_INPUT')
    if (parameter1Input.value.inputVariableOption) {
      console.log('parameter1Input.value.inputVariableOption')
      console.log(parameter1Input.value.inputVariableOption)
      ifCodeBlockParamsInput.variableNameParam.value = parameter1Input.value.inputVariableOption.variableName
    }
  }
  else if (parameter1Input.value.inputTypeOption?.dataOptionType == EDataOptionsTypes.DATA_VALUE_INPUT) {
    console.log('Elseeeee')
    if (parameter1Input.value.inputTextOption) {
      ifCodeBlockParamsInput.variableNameParam.value = parameter1Input.value.inputTextOption
    }

  }
  if (operatorInput.value) {
    ifCodeBlockParamsInput.operatorParam.value = operatorInput.value.operatorValue
  }
  if (parameter2Input.value.inputTypeOption?.dataOptionType == EDataOptionsTypes.VARIABLE_INPUT) {
    if (parameter2Input.value.inputVariableOption) {
      ifCodeBlockParamsInput.evaluateParam.value = parameter2Input.value.inputVariableOption.variableName
    }
  }
  else if (parameter2Input.value.inputTypeOption?.dataOptionType == EDataOptionsTypes.DATA_VALUE_INPUT) {
    console.log('Elseeeee222')
    if (parameter2Input.value.inputTextOption) {
      ifCodeBlockParamsInput.evaluateParam.value = parameter2Input.value.inputTextOption
    }
  }
  console.warn('ifCodeBlockParamsInput')
  console.warn(ifCodeBlockParamsInput)

  let newDeclare = new IfCodeBlock(
    {
      parentCodeBlockType: ECodeBlockTypes.ROOT,
      ifCodeBlockParams: ifCodeBlockParamsInput
    }
  )
  console.log(newDeclare)
  emit('codeBlockCreated', newDeclare)
  webSpeechApiStore.speak(t('CICBC_SPK_CREATE_IF_CONFIRMED', { line: String(props.lineNumber)}))
  emit('cancelBlockCreation')
}

const handleUpdatedParameter1 = (updatedData: TInputOrVariableReturnValue) => {
  console.log('handleUpdatedParameter1')
  console.log('updatedData')
  console.log(updatedData)
  parameter1Input.value = updatedData
}

const handleUpdatedParameter2 = (updatedData: TInputOrVariableReturnValue) => {
  console.log('handleUpdatedParameter2')
  console.log('updatedData')
  console.log(updatedData)
  parameter2Input.value = updatedData
}

const handleUpdatedOperator = (updatedData: TOperator) => {
  console.log('handleUpdatedOperator')
  console.log('updatedData')
  console.log(updatedData)
  operatorInput.value = updatedData
}

function handleEscapeKey(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    webSpeechApiStore.cancel()
    webSpeechApiStore.speak(t('CICBC_SPK_BLOCK_CANCELLED')) // “Creación del bloque cancelada”
    emit('cancelBlockCreation')
  }
}
//para el valor actual
// ==== Helpers de voz ====
const safeToSpeech = (v: unknown) => {
  if (v === null || v === undefined) return t('CDCBC_SPK_EMPTY') || 'vacío'
  const s = String(v).trim()
  return s.length ? s : (t('CDCBC_SPK_EMPTY') || 'vacío')
}

const paramValueLabel = (p: TInputOrVariableReturnValue) => {
  if (p?.inputTypeOption?.dataOptionType === EDataOptionsTypes.VARIABLE_INPUT) {
    return safeToSpeech(p.inputVariableOption?.variableName)
  }
  if (p?.inputTypeOption?.dataOptionType === EDataOptionsTypes.DATA_VALUE_INPUT) {
    return safeToSpeech(p.inputTextOption)
  }
  return t('CDCBC_SPK_EMPTY') || 'vacío'
}

// --- Normalizador (quita tildes/espacios y mayúsculas)
const normalizeKey = (s?: string) =>
  (s ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '')
    .toUpperCase()

// --- Fallback de operadores RELACIONALES (ajusta a tus valores reales)
const FALLBACK_REL_OP_LABELS: Record<string, string> = {
  '==': 'igual', '=': 'igual', 'IGUAL': 'igual', 'EQ': 'igual',

  '!=': 'diferente', '<>': 'diferente', 'DIFERENTE': 'diferente', 'NEQ': 'diferente',

  '>': 'mayor', 'MAYOR': 'mayor', 'GT': 'mayor',

  '<': 'menor', 'MENOR': 'menor', 'LT': 'menor',

  '>=': 'mayor o igual', 'MAYOROIGUAL': 'mayor o igual', 'GE': 'mayor o igual',

  '<=': 'menor o igual', 'MENOROIGUAL': 'menor o igual', 'LE': 'menor o igual'
}

const operatorLabel = () => {
  // Si tu SelectOperator emite claves i18n, dales prioridad
  if (operatorInput.value?.operatorViewLabel) {
    return String(t(operatorInput.value.operatorViewLabel))
  }
  if (operatorInput.value?.operatorSpeechLabel) {
    return operatorInput.value.operatorSpeechLabel
  }
  // Fallback con el valor crudo
  const raw = operatorInput.value?.operatorValue
  const key = normalizeKey(raw)
  return FALLBACK_REL_OP_LABELS[key] ?? (raw ?? (t('CICBC_SPK_NO_OPERATOR') || 'sin operador'))
}

// ==== Anunciadores de foco ====
const announceParam1Focus = () => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(`${t('CICBC_SPK_PARAM_1')} ${paramValueLabel(parameter1Input.value)}`)
}
const announceOperatorFocus = () => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(`${t('CICBC_SPK_OPERATOR')} ${operatorLabel()}`)
}
const announceParam2Focus = () => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(`${t('CICBC_SPK_PARAM_2')} ${paramValueLabel(parameter2Input.value)}`)
}



//#region Emits
const emit = defineEmits<{
  (e: 'codeBlockCreated', codeBlockData: TCodeBlock): void
  (e: 'cancelBlockCreation'):void
}>()
//#endregion Emits

//#region Lifecycle Hooks
// Conectar al WebSocket cuando el componente se monta
onMounted(() => {
  webSpeechApiStore.speak(t('CICBC_SPK_CREATE_IF'))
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
import { IfCodeBlock, IfCodeBlockParams } from 'src/constants/CodeBlockDefinitions';
import { ECodeBlockTypes, TCodeBlock, TInputOrVariableReturnValue, EOperatorsTypes, EDataOptionsTypes, TOperator } from 'src/types/CustomTypes';
import { defineComponent, onMounted,onUnmounted, ref, watch } from 'vue'
import InputOrVariableCodeBlockComponent from './InputOrVariableCodeBlockComponent.vue';
import SelectOperatorCodeBlockComponent from './SelectOperatorCodeBlockComponent.vue';
import { useKeyBoardHandlerStore } from 'src/stores/keyboard-handler-store';
import { useWebSpeechApiStore } from 'src/stores/speech-synthesis-store';

export default defineComponent({
  name: 'CreateIfCodeBlockComponent'
})
</script>

<style>
.createBlockContainer {
  background-color: white;
  height: 100%;
  display: flex;
  flex-direction: column;

}
</style>
