<template>
  <div class="createBlockContainer">
    <q-card>
      <q-card-section>
        <div class="text-h6">FOR</div>
      </q-card-section>

      <q-card-section class="q-pt-none">
        <div class="q-pa-md">
          <div class="row q-col-gutter-md">

            <!-- Variable del for (nombre de la variable) -->
            <div class="col">
              <div class="parametro">
                <label>{{ $t('CFCBC_PARAM_VARIABLE') }}</label>
                <InputOrVariableCodeBlockComponent
                  variableCodeBlockName="forVar"
                  :hasFocus="createForCodeBlockControls.variableFocus"
                  @emitUpdatedData="(d) => (varInput = d)"
                />
              </div>
            </div>

            <!-- Valor inicial -->
            <div class="col">
              <div class="parametro">
                <label for="">{{ $t("CFCBC_PARAM_INITIAL_FOR") }}</label>
                <InputOrVariableCodeBlockComponent
                  variableCodeBlockName="selectvar1"
                  :hasFocus="createForCodeBlockControls.initFocus"
                  @emitUpdatedData="(d) => (initInput = d)"
                />
              </div>
            </div>

            <!-- Operador relacional -->
            <div class="col">
              <div class="parametro">
                <label for="">{{ $t('CFCBC_PARAM_OPERATOR_FOR') }}</label>
                <SelectOperatorCodeBlockComponent
                  operatorCodeBlockName="forOp"
                  :hasFocus="createForCodeBlockControls.operatorFocus"
                  :operatorsType="EOperatorsTypes.RELATIONAL"
                  @emitUpdatedData="(op) => (operatorInput = op)"
                />
              </div>
            </div>

            <!-- Condición (lado derecho del operador) -->
            <div class="col">
              <div class="parametro">
                <label>{{ $t('CFCBC_PARAM_CONDITION_FOR') }}</label>
                <InputOrVariableCodeBlockComponent
                  variableCodeBlockName="forCond"
                  :hasFocus="createForCodeBlockControls.conditionFocus"
                  @emitUpdatedData="(d) => (condInput = d)"
                />
              </div>
            </div>

            <!-- Incremento -->
            <div class="col">
              <div class="parametro">
                <label>{{ $t('CFCBC_PARAM_INCREMENT') }}</label>
                <InputOrVariableCodeBlockComponent
                  variableCodeBlockName="forInc"
                  :hasFocus="createForCodeBlockControls.incrementFocus"
                  @emitUpdatedData="(d) => (incInput = d)"
                />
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
//IMPORTS
import { useI18n } from 'vue-i18n'
import { defineComponent, ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import InputOrVariableCodeBlockComponent from './InputOrVariableCodeBlockComponent.vue'
import SelectOperatorCodeBlockComponent from './SelectOperatorCodeBlockComponent.vue'
import { ForCodeBlock } from 'src/constants/CodeBlockDefinitions'
import {
  ECodeBlockTypes,
  TCodeBlock,
  TInputOrVariableReturnValue,
  TOperator,
  EOperatorsTypes,
  EDataOptionsTypes
} from 'src/types/CustomTypes'
import { useKeyBoardHandlerStore } from 'src/stores/keyboard-handler-store'
import { useWebSpeechApiStore } from 'src/stores/speech-synthesis-store'

export interface TCreateCodeBlockProps {
  parentCodeBlockType: ECodeBlockTypes
  lineNumber: number
}
export interface TCreateForCodeBlockControls {
  variableFocus: boolean; 
  initFocus: boolean;
  operatorFocus: boolean; 
  conditionFocus: boolean; 
  incrementFocus: boolean; 
  activeIndex: number
}
//FIN IMPORTS

//DATA

const props = withDefaults(defineProps<TCreateCodeBlockProps>(), { lineNumber: 1 })

// ---- Focus / navegación

type TControls = {
  variableFocus: boolean; initFocus: boolean; operatorFocus: boolean; conditionFocus: boolean; incrementFocus: boolean; activeIndex: number;
}
const createForCodeBlockControls = ref<TCreateForCodeBlockControls>({
  variableFocus: true,
  initFocus: false,
  operatorFocus: false,
  conditionFocus: false,
  incrementFocus: false,
  activeIndex: 0
})
const controls = ref<TControls>({
  variableFocus: true,
  initFocus: false,
  operatorFocus: false,
  conditionFocus: false,
  incrementFocus: false,
  activeIndex: 0
})

const keyBoardHandlerStore = useKeyBoardHandlerStore()
const webSpeechApiStore = useWebSpeechApiStore();
const tts = useWebSpeechApiStore()
const { t } = useI18n()

// ---- Valores de entrada
let varInput  = ref<TInputOrVariableReturnValue>({ inputTypeOption: undefined, inputVariableOption: undefined, inputTextOption: undefined })
let initInput = ref<TInputOrVariableReturnValue>({ inputTypeOption: undefined, inputVariableOption: undefined, inputTextOption: undefined })
let condInput = ref<TInputOrVariableReturnValue>({ inputTypeOption: undefined, inputVariableOption: undefined, inputTextOption: undefined })
let incInput  = ref<TInputOrVariableReturnValue>({ inputTypeOption: undefined, inputVariableOption: undefined, inputTextOption: undefined })
let operatorInput = ref<TOperator | undefined>(undefined)

// FIN DATA
//METODOS
// Utilidad común (misma idea que en IF)
function resolveInput(p: TInputOrVariableReturnValue): string {
  const kind = p.inputTypeOption?.dataOptionType
  if (kind === EDataOptionsTypes.VARIABLE_INPUT) return p.inputVariableOption?.variableName ?? ''
  if (kind === EDataOptionsTypes.DATA_VALUE_INPUT) return (p.inputTextOption ?? '').toString().trim()
  return ''

}
// Confirmar creación
const confirmBlockCreation = async () => {
  // Asegura que el último input dispare @blur/@input en el hijo
  (document.activeElement as HTMLElement | null)?.blur()
  await nextTick()

  const newFor = new ForCodeBlock({
    parentCodeBlockType: ECodeBlockTypes.ROOT,
    forCodeBlockParams: {
    variableNameParam: { id: 1, label: 'Variable',        value: resolveInput(varInput.value),  paramDirection: 'input' },
    variableInitParam: { id: 2, label: 'Valor inicial',    value: resolveInput(initInput.value), paramDirection: 'input' },
    operatorParam:     { id: 3, label: 'Operador',         value: operatorInput.value?.operatorValue ?? '', paramDirection: 'input' },
    conditionParam:    { id: 4, label: 'Condición',        value: resolveInput(condInput.value), paramDirection: 'input' },
    incrementParam:    { id: 5, label: 'Incremento',       value: resolveInput(incInput.value),  paramDirection: 'input' },
  
    }
  })

  emit('codeBlockCreated', newFor)
  tts.speak(t('CFCBC_SPK_CREATE_FOR_CONFIRMED', { line: String(props.lineNumber) }))
  emit('cancelBlockCreation')
}

function handleEscapeKey (e: KeyboardEvent) {
  if (e.key === 'Escape') {
    tts.cancel()
    tts.speak(t('CFCBC_SPK_BLOCK_CANCELLED'))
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
const announceVarInputFocus = () => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(`${t('CFCBC_SPK_PARAM_VARIABLE_SELECTED')} ${paramValueLabel(varInput.value)}`)
}
const announceVarInit = () => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(`${t('CFCBC_SPK_PARAM_INITIAL_SELECTED')} ${paramValueLabel(initInput.value)}`)
}
const announceOperatorFocus = () => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(`${t('CFCBC_SPK_OPERATOR_SELECTED')} ${operatorLabel()}`)
}
const announceCondicFocus = () => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(`${t('CFCBC_SPK_PARAM_CONDITION_SELECTED')} ${paramValueLabel(condInput.value)}`)
}
const announceIncremtFocus = () => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(`${t('CFCBC_SPK_PARAM_INCREMENT_SELECTED')} ${paramValueLabel(incInput.value)}`)
}


//FIN METODOS

//EMITS
const emit = defineEmits<{
  (e: 'codeBlockCreated', codeBlockData: TCodeBlock): void
  (e: 'cancelBlockCreation'): void
}>()

//FIN EMITS

//WATCH
watch(
  () => keyBoardHandlerStore.currentEvent,
  (newValue, oldvalue) => {
    if(newValue.eventName != 'nullEvent'){
      if(newValue.eventName == 'Control+k'){

      }
      if(newValue.eventName == 'Tab' || newValue.eventName == 'Shift+Tab' ){

        if(newValue.eventName == 'Tab'){
          createForCodeBlockControls.value.activeIndex = createForCodeBlockControls.value.activeIndex+1;
          if(createForCodeBlockControls.value.activeIndex > 5){
            createForCodeBlockControls.value.activeIndex = 0;
          }
        }
        else{
          createForCodeBlockControls.value.activeIndex = createForCodeBlockControls.value.activeIndex - 1;
          if(createForCodeBlockControls.value.activeIndex < 0){
            createForCodeBlockControls.value.activeIndex = 4;
          }
        }

        if(createForCodeBlockControls.value.activeIndex === 0){
          createForCodeBlockControls.value.variableFocus = true;
          createForCodeBlockControls.value.initFocus = false;
          createForCodeBlockControls.value.operatorFocus = false;
          createForCodeBlockControls.value.conditionFocus = false;
          createForCodeBlockControls.value.incrementFocus = false;
          //webSpeechApiStore.speak(t('CFCBC_SPK_PARAM_VARIABLE_SELECTED'))
          announceVarInputFocus()
          console.log(createForCodeBlockControls.value.activeIndex)
        }
        else if (createForCodeBlockControls.value.activeIndex === 1){
          createForCodeBlockControls.value.variableFocus = false;
          createForCodeBlockControls.value.initFocus = true;
          createForCodeBlockControls.value.operatorFocus = false;
          createForCodeBlockControls.value.conditionFocus = false;
          createForCodeBlockControls.value.incrementFocus = false;
          //webSpeechApiStore.speak(t('CFCBC_SPK_PARAM_INITIAL_SELECTED'))
          announceVarInit()
        }
        else if (createForCodeBlockControls.value.activeIndex === 2){
          createForCodeBlockControls.value.variableFocus = false;
          createForCodeBlockControls.value.initFocus = false;
          createForCodeBlockControls.value.operatorFocus = true;
          createForCodeBlockControls.value.conditionFocus = false;
          createForCodeBlockControls.value.incrementFocus = false;
          //webSpeechApiStore.speak(t('CFCBC_SPK_OPERATOR_SELECTED'))
          announceOperatorFocus()
        }
        else if (createForCodeBlockControls.value.activeIndex === 3) {
          createForCodeBlockControls.value.variableFocus = false;
          createForCodeBlockControls.value.initFocus = false;
          createForCodeBlockControls.value.operatorFocus = false;
          createForCodeBlockControls.value.conditionFocus = true;
          createForCodeBlockControls.value.incrementFocus = false;
          //webSpeechApiStore.speak(t('CFCBC_SPK_PARAM_CONDITION_SELECTED'))
          announceCondicFocus()
        }
        else if (createForCodeBlockControls.value.activeIndex === 4){
        createForCodeBlockControls.value.variableFocus = false;
          createForCodeBlockControls.value.initFocus = false;
          createForCodeBlockControls.value.operatorFocus = false;
          createForCodeBlockControls.value.conditionFocus = false;
          createForCodeBlockControls.value.incrementFocus = true;
          //webSpeechApiStore.speak(t('CFCBC_SPK_PARAM_INCREMENT_SELECTED'))
          announceIncremtFocus()
        }
      }
    }
  }

)
// Navegación con Tab/Shift+Tab
/*
watch(
  () => keyBoardHandlerStore.currentEvent,
  (ev) => {
    if (ev.eventName === 'nullEvent') return
    if (ev.eventName === 'Tab' || ev.eventName === 'Shift+Tab') {
      const dir = ev.eventName === 'Tab' ? 1 : -1
      controls.value.activeIndex = (controls.value.activeIndex + dir + 5) % 5

      const i = controls.value.activeIndex
      controls.value.variableFocus  = i === 0
      controls.value.initFocus      = i === 1
      controls.value.operatorFocus  = i === 2
      controls.value.conditionFocus = i === 3
      controls.value.incrementFocus = i === 4

      const msgs = [
        t('CFCBC_SPK_PARAM_VARIABLE_SELECTED'),   // e.g., “Variable”
        t('CFCBC_SPK_PARAM_INITIAL_SELECTED'),    // “Valor inicial”
        t('CFCBC_SPK_OPERATOR_SELECTED'),         // “Operador”
        t('CFCBC_SPK_PARAM_CONDITION_SELECTED'),  // “Condición”
        t('CFCBC_SPK_PARAM_INCREMENT_SELECTED')   // “Incremento”
      ]
      tts.speak(msgs[i] || '')
    }
  }
)
*/
onMounted(() => {
  tts.speak(t('CFCBC_SPK_CREATE_FOR'))
  window.addEventListener('keydown', handleEscapeKey)

  const handleShortcut = (event: KeyboardEvent) => {
    if (event.ctrlKey && event.altKey && event.key === 'Enter') {
      event.preventDefault()
      confirmBlockCreation()
    }
  }
  window.addEventListener('keydown', handleShortcut)

  onUnmounted(() => window.removeEventListener('keydown', handleShortcut))
})

onUnmounted(() => window.removeEventListener('keydown', handleEscapeKey))
</script>

<style>
.createBlockContainer { display: block; }
.parametro label { display:block; margin-bottom: 6px; }
</style>
