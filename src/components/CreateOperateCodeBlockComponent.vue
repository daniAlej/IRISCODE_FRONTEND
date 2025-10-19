<template>
  <div class="createBlockContainer">
    <q-card>
      <q-card-section>
        <div class="text-h6">OPERATE</div>
      </q-card-section>
      <q-card-section class="q-pt-none">
        <div class="q-pa-md">
          <div class="row">
            <!-- Crear un componente que permita mediante selects o inputs el valor del parametro -->

            <div class="col">
              <div class="parametro">
                <label for="">{{$t("COCB_PARAM_DEST_VAR")}}</label>

                <div class="selectVariableCodeBlockContainer">
                  <!-- <InputOrVariableCodeBlockComponent :variable="{
                    variableCodeBlockId: 1,
                    variableCodeBlockName: 'var12',
                    variableCodeBlockType: EVariablesDataTypes.INT,
                    variableCodeBlockValue: '123'
                  }" /> -->
                  <SelectVariableCodeBlockComponent variableCodeBlockName="selectvar"
                    :hasFocus="createOperateCodeBlockControls.variableFocus"
                    @emitUpdatedData="(updatedData: TVariable) => handleUpdatedVariable(updatedData)" />
                </div>
              </div>
            </div>
            <div class="col">
              <div class="parametro">
                <label for="">{{$t("COCB_PARAM_SOURCE_1")}}</label>
                <InputOrVariableCodeBlockComponent variableCodeBlockName="selectvar1"
                  ref="param1Ref"
                  :hasFocus="createOperateCodeBlockControls.parameter1Focus"
                  @emitUpdatedData="(updatedData) => handleUpdatedParameter1(updatedData)" />
              </div>
            </div>
            <div class="col">
              <div class="parametro">
                <label for="">{{$t("COCB_PARAM_OPERATOR_OPERATE")}}</label>
                <SelectOperatorCodeBlockComponent operatorCodeBlockName="ifoperator"
                  :hasFocus="createOperateCodeBlockControls.operatorFocus" :operatorsType="EOperatorsTypes.ARITHMETIC"
                  @emitUpdatedData="(updatedData) => handleUpdatedOperator(updatedData)" />
              </div>
            </div>
            <div class="col">
              <div class="parametro">
                <label for="">{{$t("COCB_PARAM_SOURCE_2")}}</label>
                <InputOrVariableCodeBlockComponent variableCodeBlockName="selectvar2"
                  :hasFocus="createOperateCodeBlockControls.parameter2Focus"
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

//#region Imports
import { useI18n } from 'vue-i18n'
//#endregion Imports

//#region Props type definition
export interface TCreateCodeBlockProps {
  parentCodeBlockType: ECodeBlockTypes
  lineNumber: number
}

export interface TCreateOperateCodeBlockControls {
  variableFocus: boolean;
  parameter1Focus: boolean;
  operatorFocus: boolean;
  parameter2Focus: boolean;
  activeIndex: number;
}

//#endregion Props type definition

//#region Props
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = withDefaults(defineProps<TCreateCodeBlockProps>(), {lineNumber: 1});
//#endregion Props



//#region Data


const { t } = useI18n()
const keyBoardHandlerStore = useKeyBoardHandlerStore();
const webSpeechApiStore = useWebSpeechApiStore();



const createOperateCodeBlockControls = ref<TCreateOperateCodeBlockControls>({
  variableFocus: true,
  parameter1Focus: false,
  operatorFocus: false,
  parameter2Focus: false,
  activeIndex: 0,
})

const variableInput = ref<TVariable>()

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

//#region Methods

const handleUpdatedVariable = (updatedData: TVariable) => {
  console.log('handleUpdatedParameter1')
  console.log('updatedData')
  console.log(updatedData)
  variableInput.value = updatedData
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
    webSpeechApiStore.speak(t('COCB_SPK_BLOCK_CANCELLED')) // “Creación del bloque cancelada”
    emit('cancelBlockCreation')
  }
}
const confirmBlockCreation = () => {
  console.log('confirmBlockCreation')
  let operateCodeBlockParamsInput = {
    destinationVariableParam:
      { id: 1, label: t('COCB_SCRIPT_METODO_CBC_VAR'), value: '', paramDirection: 'input' }, //definir el value esperado por el tipo de variable
    sourceOneParam:
      { id: 2, label: t('COCB_SCRIPT_METODO_CBC_OPERATE'), value: '', paramDirection: 'input' },
    operatorParam:
      { id: 3, label: t('COCB_SCRIPT_METODO_CBC_VALUE'), value: '', paramDirection: 'input' },
    sourceTwoParam:
      { id: 4, label: t('COCB_SCRIPT_METODO_CBC_VALUE'), value: '', paramDirection: 'input' }
  } as OperateCodeBlockParams

  if (variableInput.value) {
    operateCodeBlockParamsInput.destinationVariableParam.value = variableInput.value.variableName
  }

  if (parameter1Input.value.inputTypeOption?.dataOptionType == EDataOptionsTypes.VARIABLE_INPUT) {
    console.log('EDataOptionsTypes.VARIABLE_INPUT')
    if (parameter1Input.value.inputVariableOption) {
      console.log('parameter1Input.value.inputVariableOption')
      console.log(parameter1Input.value.inputVariableOption)
      operateCodeBlockParamsInput.sourceOneParam.value = parameter1Input.value.inputVariableOption.variableName
    }
  }
  else if (parameter1Input.value.inputTypeOption?.dataOptionType == EDataOptionsTypes.DATA_VALUE_INPUT) {
    console.log('Elseeeee')
    if (parameter1Input.value.inputTextOption) {
      operateCodeBlockParamsInput.sourceOneParam.value = parameter1Input.value.inputTextOption
    }
  }
  if (operatorInput.value) {
    operateCodeBlockParamsInput.operatorParam.value = operatorInput.value.operatorValue
  }
  if (parameter2Input.value.inputTypeOption?.dataOptionType == EDataOptionsTypes.VARIABLE_INPUT) {
    if (parameter2Input.value.inputVariableOption) {
      operateCodeBlockParamsInput.sourceTwoParam.value = parameter2Input.value.inputVariableOption.variableName
    }
  }
  else if (parameter2Input.value.inputTypeOption?.dataOptionType == EDataOptionsTypes.DATA_VALUE_INPUT) {
    console.log('Elseeeee222')
    if (parameter2Input.value.inputTextOption) {
      operateCodeBlockParamsInput.sourceTwoParam.value = parameter2Input.value.inputTextOption
    }
  }
  console.warn('operateCodeBlockParamsInput')
  console.warn(operateCodeBlockParamsInput)

  let newDeclare = new OperateCodeBlock(
    {
      parentCodeBlockType: ECodeBlockTypes.ROOT,
      operateCodeBlockParams: operateCodeBlockParamsInput
    }
  )
  emit('codeBlockCreated', newDeclare)
  webSpeechApiStore.speak(t('COCB_SPK_CREATE_OPERATE_CONFIRMED', { line: String(props.lineNumber)}))
  emit('cancelBlockCreation')
}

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
//para el operador
// --- Normalizador para llaves (quita tildes/espacios y mayúsculas)
const normalizeKey = (s?: string) =>
  (s ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // quita acentos
    .replace(/\s+/g, '')
    .toUpperCase()

// --- Fallback para nombres "hablables" de operadores
const FALLBACK_OPERATOR_LABELS: Record<string, string> = {
  'MAS': 'más', 'PLUS': 'más', '+': 'más', 'ADD': 'más',

  'MENOS': 'menos', 'MINUS': 'menos', '-': 'menos', 'SUB': 'menos',

  'POR': 'por', 'MULTIPLICAR': 'por', 'MUL': 'por', '*': 'por', 'X': 'por',

  'DIVIDIDO': 'dividido', 'DIV': 'dividido', '/': 'dividido',

  'MODULO': 'módulo', 'MOD': 'módulo', '%': 'módulo'
}

const operatorLabel = () => {
  // Si tu operador trae una key i18n (p.ej. operatorViewLabel) úsala:
  // return operatorInput.value?.operatorViewLabel ? t(operatorInput.value.operatorViewLabel) as string
  // Fallback: usa el valor "crudo" (mas, menos, por, dividido, modulo)
 // 1) Si el selector de operador envía una key i18n, úsala:
  // (ajusta nombres si tu TOperator trae estas propiedades)
  if (operatorInput.value?.operatorViewLabel) {
    return String(t(operatorInput.value.operatorViewLabel))
  }
  if (operatorInput.value?.operatorSpeechLabel) {
    return operatorInput.value.operatorSpeechLabel
  }

  // 2) Si no, usa el value crudo con fallback
  const raw = operatorInput.value?.operatorValue
  const key = normalizeKey(raw)
  return FALLBACK_OPERATOR_LABELS[key] ?? (raw ?? (t('COCB_SPK_NO_OPERATOR') || 'sin operador'))
}

// ==== Anunciadores de foco ====
const announceDestVarFocus = () => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(`${t('COCB_SPK_OPERATE_VAR')} ${safeToSpeech(variableInput.value?.variableName)}`)
  
}

const announceParam1Focus = () => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(`${t('COCB_SPK_OPERATE_PARAM_1')} ${paramValueLabel(parameter1Input.value)}`)
}

const announceOperatorFocus = () => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(`${t('COCB_SPK_OPERATE_OPERATOR')} ${operatorLabel()}`)
}

const announceParam2Focus = () => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(`${t('COCB_SPK_OPERATE_PARAM_2')} ${paramValueLabel(parameter2Input.value)}`)
}




//#endregion Methods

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
          createOperateCodeBlockControls.value.activeIndex = createOperateCodeBlockControls.value.activeIndex + 1;
          if (createOperateCodeBlockControls.value.activeIndex > 4) {
            createOperateCodeBlockControls.value.activeIndex = 0;
          }
        }
        else {
          createOperateCodeBlockControls.value.activeIndex = createOperateCodeBlockControls.value.activeIndex - 1;
          if (createOperateCodeBlockControls.value.activeIndex < 0) {
            createOperateCodeBlockControls.value.activeIndex = 3;
          }
        }

        if (createOperateCodeBlockControls.value.activeIndex === 0) {
          //webSpeechApiStore.speak(t('COCB_SPK_OPERATE_VAR'))
          createOperateCodeBlockControls.value.variableFocus = true;
          createOperateCodeBlockControls.value.parameter1Focus = false;
          createOperateCodeBlockControls.value.operatorFocus = false;
          createOperateCodeBlockControls.value.parameter2Focus = false;
          announceDestVarFocus()
        }

        if (createOperateCodeBlockControls.value.activeIndex === 1) {
          //webSpeechApiStore.speak(t('COCB_SPK_OPERATE_PARAM_1'))
          createOperateCodeBlockControls.value.variableFocus = false;
          createOperateCodeBlockControls.value.parameter1Focus = true;
          createOperateCodeBlockControls.value.operatorFocus = false;
          createOperateCodeBlockControls.value.parameter2Focus = false;
          announceParam1Focus()
        }
        else if (createOperateCodeBlockControls.value.activeIndex === 2) {
          //webSpeechApiStore.speak(t('COCB_SPK_OPERATE_OPERATOR'))
          createOperateCodeBlockControls.value.variableFocus = false;
          createOperateCodeBlockControls.value.parameter1Focus = false;
          createOperateCodeBlockControls.value.operatorFocus = true;
          createOperateCodeBlockControls.value.parameter2Focus = false;
          announceOperatorFocus()
        }
        else if (createOperateCodeBlockControls.value.activeIndex === 3) {
          //webSpeechApiStore.speak(t('COCB_SPK_OPERATE_PARAM_2'))
          createOperateCodeBlockControls.value.variableFocus = false;
          createOperateCodeBlockControls.value.parameter1Focus = false;
          createOperateCodeBlockControls.value.operatorFocus = false;
          createOperateCodeBlockControls.value.parameter2Focus = true;
          announceParam2Focus()
        }
      }
    }
  }
)

//#endregion Watchers



//#region Emits
const emit = defineEmits<{
  (e: 'codeBlockCreated', codeBlockData: TCodeBlock): void
  (e: 'cancelBlockCreation'):void
}>()

//#endregion Emits

//#region Lifecycle Hooks
// Conectar al WebSocket cuando el componente se monta
onMounted(() => {
  webSpeechApiStore.speak(t('COCB_SPK_CREATE_OPERATE'))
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
import { OperateCodeBlock, OperateCodeBlockParams } from 'src/constants/CodeBlockDefinitions';
import { ECodeBlockTypes, TCodeBlock, TVariable, TInputOrVariableReturnValue, TOperator, EOperatorsTypes, EDataOptionsTypes } from 'src/types/CustomTypes';
import { defineComponent, onMounted,onUnmounted, ref, watch } from 'vue'
import SelectVariableCodeBlockComponent from './SelectVariableCodeBlockComponent.vue';
import InputOrVariableCodeBlockComponent from './InputOrVariableCodeBlockComponent.vue';
import SelectOperatorCodeBlockComponent from './SelectOperatorCodeBlockComponent.vue';
import { useKeyBoardHandlerStore } from 'src/stores/keyboard-handler-store';
import { useWebSpeechApiStore } from 'src/stores/speech-synthesis-store';

export default defineComponent({
  name: 'CreateOperateCodeBlockComponent'
})
</script>

<style>
.createBlockContainer {
  display: block;

}
</style>
