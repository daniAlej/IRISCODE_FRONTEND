<template>
  <div class="createBlockContainer">
    <q-card>
      <q-card-section>
          <div class="text-h6">{{ $t('CWCBC_TEXT_WHILE') }}</div>
      </q-card-section>
      <q-card-section class="q-pt-none">
        <div class="q-pa-md">
          <div class="row">
            <!-- Crear un componente que permita mediante selects o inputs el valor del parametro -->

            <div class="col">
              <div class="parametro">
                <label for="">{{$t("CWCBC_PARAM_VARIABLE_WHILE")}}</label>

                <div class="selectVariableCodeBlockContainer">
                  <InputOrVariableCodeBlockComponent variableCodeBlockName="selectvar1"
                    :hasFocus="createWhileCodeBlockControls.parameter1Focus"
                    @emitUpdatedData="(updatedData) => handleUpdatedParameter1(updatedData)" />
                </div>
              </div>
            </div>
            <div class="col">
              <div class="parametro">
                <label for="">{{$t("CWCBC_PARAM_OPERATOR_WHILE")}}</label>
                <SelectOperatorCodeBlockComponent operatorCodeBlockName="ifoperator"
                  :hasFocus="createWhileCodeBlockControls.operatorFocus" :operatorsType="EOperatorsTypes.RELATIONAL"
                  @emitUpdatedData="(updatedData: TOperator) => handleUpdatedOperator(updatedData)" />
              </div>
            </div>
            <div class="col">
              <div class="parametro">
                <label for="">{{$t("CWCBC_PARAM_EVALUATE_WHILE")}}</label>
                <InputOrVariableCodeBlockComponent variableCodeBlockName="selectvar2"
                  :hasFocus="createWhileCodeBlockControls.parameter2Focus"
                  @emitUpdatedData="(updatedData) => handleUpdatedParameter2(updatedData)" />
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

export interface TCreateWhileCodeBlockControls {
  parameter1Focus: boolean;
  operatorFocus: boolean;
  parameter2Focus: boolean;
  activeIndex: number;
}

//Props
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = withDefaults(defineProps<TCreateCodeBlockProps>(), {lineNumber: 1});



//Data

const keyBoardHandlerStore = useKeyBoardHandlerStore();
const webSpeechApiStore = useWebSpeechApiStore();


const { t } = useI18n()


const createWhileCodeBlockControls = ref<TCreateWhileCodeBlockControls>({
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



//Methods

const confirmBlockCreation = () => {
  console.log('confirmBlockCreation')
  let whileCodeBlockParamsInput = {
    variableNameParam:
      { id: 3, label: 'Variable', value: '', paramDirection: 'input' }, //definir el value esperado por el tipo de variable
    operatorParam:
      { id: 4, label: 'Operador', value: '', paramDirection: 'input' },
    conditionParam:
      { id: 4, label: 'Evaluar', value: '', paramDirection: 'input' }
  } as WhileCodeBlockParams

  if (parameter1Input.value.inputTypeOption?.dataOptionType == EDataOptionsTypes.VARIABLE_INPUT) {
    console.log('EDataOptionsTypes.VARIABLE_INPUT')
    if (parameter1Input.value.inputVariableOption) {
      console.log('parameter1Input.value.inputVariableOption')
      console.log(parameter1Input.value.inputVariableOption)
      whileCodeBlockParamsInput.variableNameParam.value = parameter1Input.value.inputVariableOption.variableName
    }
  }
  else if (parameter1Input.value.inputTypeOption?.dataOptionType == EDataOptionsTypes.DATA_VALUE_INPUT) {
    console.log('Elseeeee')
    if (parameter1Input.value.inputTextOption) {
      whileCodeBlockParamsInput.variableNameParam.value = parameter1Input.value.inputTextOption
    }

  }
  if (operatorInput.value) {
    whileCodeBlockParamsInput.operatorParam.value = operatorInput.value.operatorValue
  }
  if (parameter2Input.value.inputTypeOption?.dataOptionType == EDataOptionsTypes.VARIABLE_INPUT) {
    if (parameter2Input.value.inputVariableOption) {
      whileCodeBlockParamsInput.conditionParam.value = parameter2Input.value.inputVariableOption.variableName
    }
  }
  else if (parameter2Input.value.inputTypeOption?.dataOptionType == EDataOptionsTypes.DATA_VALUE_INPUT) {
    console.log('Elseeeee222')
    if (parameter2Input.value.inputTextOption) {
      whileCodeBlockParamsInput.conditionParam.value = parameter2Input.value.inputTextOption
    }
  }
  console.warn('whileCodeBlockParamsInput')
  console.warn(whileCodeBlockParamsInput)

  let newWhile = new WhileCodeBlock(
    {
      parentCodeBlockType: ECodeBlockTypes.ROOT,
      whileCodeBlockParams: whileCodeBlockParamsInput
    }
  )
  console.log(newWhile)
  emit('codeBlockCreated', newWhile)
  webSpeechApiStore.speak(t('CWCBC_SPK_CREATE_WHILE_CONFIRMED', { line: String(props.lineNumber)}))
  emit('cancelBlockCreation')
}
function handleEscapeKey(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    webSpeechApiStore.cancel()
    webSpeechApiStore.speak(t('CWCBC_SPK_BLOCK_CANCELLED')) // “Creación del bloque cancelada”
    emit('cancelBlockCreation')
  }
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

//para el valor actual
// ==== Helpers de voz ====
const safeToSpeech = (v: unknown) => {
  if (v === null || v === undefined) return t('CDCBC_SPK_EMPTY') || 'vacío'
  const s = String(v).trim()
  return s.length ? s : (t('CWCBC_SPK_EMPTY') || 'vacío')
}

const paramValueLabel = (p: TInputOrVariableReturnValue) => {
  if (p?.inputTypeOption?.dataOptionType === EDataOptionsTypes.VARIABLE_INPUT) {
    return safeToSpeech(p.inputVariableOption?.variableName)
  }
  if (p?.inputTypeOption?.dataOptionType === EDataOptionsTypes.DATA_VALUE_INPUT) {
    return safeToSpeech(p.inputTextOption)
  }
  return t('CWCBC_SPK_EMPTY') || 'vacío'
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
  webSpeechApiStore.speak(`${t('CWCBC_SPK_VAR_SELECTED')} ${paramValueLabel(parameter1Input.value)}`)
}
const announceOperatorFocus = () => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(`${t('CWCBC_SPK_OPERATOR_SELECTED')} ${operatorLabel()}`)
}
const announceParam2Focus = () => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(`${t('CWCBC_SPK_CONDITION_SELECTED')} ${paramValueLabel(parameter2Input.value)}`)
}

//Emits
const emit = defineEmits<{
  (e: 'codeBlockCreated', codeBlockData: TCodeBlock): void
  (e: 'cancelBlockCreation'):void
}>()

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
          createWhileCodeBlockControls.value.activeIndex = createWhileCodeBlockControls.value.activeIndex + 1;
          if (createWhileCodeBlockControls.value.activeIndex > 3) {
            createWhileCodeBlockControls.value.activeIndex = 0;
          }
        }
        else {
          createWhileCodeBlockControls.value.activeIndex = createWhileCodeBlockControls.value.activeIndex - 1;
          if (createWhileCodeBlockControls.value.activeIndex < 0) {
            createWhileCodeBlockControls.value.activeIndex = 2;
          }
        }

        if (createWhileCodeBlockControls.value.activeIndex === 0) {
          //webSpeechApiStore.speak(t('CWCBC_SPK_VAR_SELECTED'))
          createWhileCodeBlockControls.value.parameter1Focus = true;
          createWhileCodeBlockControls.value.operatorFocus = false;
          createWhileCodeBlockControls.value.parameter2Focus = false;
          announceParam1Focus()

        }
        else if (createWhileCodeBlockControls.value.activeIndex === 1) {
          //webSpeechApiStore.speak(t('CWCBC_SPK_OPERATOR_SELECTED'))
          createWhileCodeBlockControls.value.parameter1Focus = false;
          createWhileCodeBlockControls.value.operatorFocus = true;
          createWhileCodeBlockControls.value.parameter2Focus = false;
          announceOperatorFocus()
        }
        else if (createWhileCodeBlockControls.value.activeIndex === 2) {
          //webSpeechApiStore.speak(t('CWCBC_SPK_CONDITION_SELECTED'))
          createWhileCodeBlockControls.value.parameter1Focus = false;
          createWhileCodeBlockControls.value.operatorFocus = false;
          createWhileCodeBlockControls.value.parameter2Focus = true;
          announceParam2Focus()
        }
      }
    }
  }
)

//#endregion Watchers



//#region Lifecycle Hooks
// Conectar al WebSocket cuando el componente se monta
onMounted(() => {
  webSpeechApiStore.speak(t('CWCBC_SPK_CREATE_WHILE'))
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
import { WhileCodeBlock, WhileCodeBlockParams } from 'src/constants/CodeBlockDefinitions';
import { ECodeBlockTypes, TCodeBlock, TOperator, TInputOrVariableReturnValue, EOperatorsTypes, EDataOptionsTypes } from 'src/types/CustomTypes';
import { defineComponent, onMounted, onUnmounted, ref, watch } from 'vue'
import InputOrVariableCodeBlockComponent from './InputOrVariableCodeBlockComponent.vue';
import SelectOperatorCodeBlockComponent from './SelectOperatorCodeBlockComponent.vue';
import { useKeyBoardHandlerStore } from 'src/stores/keyboard-handler-store';
import { useWebSpeechApiStore } from 'src/stores/speech-synthesis-store';

export default defineComponent({
  name: 'CreateWhileCodeBlockComponent'
})
</script>

<style>
.createBlockContainer {
  display: block;

}
</style>
