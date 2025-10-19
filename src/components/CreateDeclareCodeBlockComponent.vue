<template>
  <div class="createBlockContainer">
    <q-card>
      <q-card-section>
        <div class="text-h6">{{ $t("CDCBC_TEXT_DECLARE") }}</div>
      </q-card-section>

      <q-card-section class="q-pt-none">
        <div class="q-pa-md">
          <div class="row">
            <!-- Nombre de la variable -->
            <div class="col">
              <div class="parametro">
                <label for="">{{ $t("CDCBC_PARAM_NAME") }}</label>
                <input
                  type="text"
                  style="margin-right: 10px;"
                  v-model="inputVariableNameParam"
                  ref="inputNombreVariableTxtRef"
                  @keyup="speakInput"
                  @keyup.esc="handleEscape"
                />
              </div>
            </div>

            <!-- Tipo de variable -->
            <div class="col">
              <div class="parametro">
                <SelectDataTypeCodeBlockComponent
                  datatypeCodeBlockName="$t(CDCBC_SELECT_TYPE)"
                  :hasFocus="createDeclareCodeBlockControls.variableTypeFocus"
                  @emitUpdatedData="(updatedData) => handleUpdatedDataTypeParameter(updatedData)"
                  
                />
              </div>
            </div>

            <!-- Valor inicial -->
            <div class="col">
              <div class="parametro">
                <label for="">{{ $t("CDCBC_PARAM_INITIAL") }}</label>
                <CustomInput
                  ref="inputValorInicialRef"
                  v-model="inputInitValueParam"
                  :hasFocus="createDeclareCodeBlockControls.variableInitValueFocus"
                  :selectOnFocus="true"
                  @escape="handleEscape"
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
import { useI18n } from 'vue-i18n'
import { DeclareCodeBlock, DeclareCodeBlockParams } from 'src/constants/CodeBlockDefinitions';
import { ECodeBlockTypes, TCodeBlock, EVariablesDataTypes, TCustomSelectDataOption } from 'src/types/CustomTypes';
import { onMounted, onUnmounted, ref, watch } from 'vue'
import SelectDataTypeCodeBlockComponent from 'src/components/SelectDataTypeCodeBlockComponent.vue'
import { useKeyBoardHandlerStore } from 'src/stores/keyboard-handler-store';
import { useWebSpeechApiStore } from 'src/stores/speech-synthesis-store';
import { preProcessFile } from 'typescript';
import CustomInput from 'src/components/CustomInput.vue'

export interface TCreateCodeBlockProps {
  parentCodeBlockType: ECodeBlockTypes
  lineNumber: number
}

export interface TCreateDeclareCodeBlockControls {
  variableNameFocus: boolean;
  variableTypeFocus: boolean;
  variableInitValueFocus: boolean;
  activeIndex: number;
}



// Props
const props = withDefaults(defineProps<TCreateCodeBlockProps>(),{lineNumber: 1});



// Data
const { t } = useI18n()
const keyBoardHandlerStore = useKeyBoardHandlerStore();
const webSpeechApiStore = useWebSpeechApiStore();

const inputVariableNameParam = ref<string>('')
const inputVariableTypeParam = ref<EVariablesDataTypes>(EVariablesDataTypes.INT)
const inputInitValueParam = ref<number | string | boolean>('')
const createDeclareCodeBlockControls = ref<TCreateDeclareCodeBlockControls>({
  variableNameFocus: true,
  variableTypeFocus: false,
  variableInitValueFocus: false,
  activeIndex: 0,
})
const variableTypeInput = ref<TCustomSelectDataOption>()
const inputValorInicialTxtRef = ref<HTMLInputElement | null>(null);
const inputNombreVariableTxtRef = ref<HTMLInputElement | null>(null);

// Methods
const handleUpdatedDataTypeParameter = (updatedData: TCustomSelectDataOption) => {
  if (updatedData.tag != null) {
    variableTypeInput.value = updatedData
  }
}

const handleEscape = (event: KeyboardEvent) => {
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(t('CDCBC_SPK_BLOCK_CANCELLED'))
  emit('cancelBlockCreation')
}

const speakInput = (event: KeyboardEvent) => {
  if (event.key === 'Tab') return
  webSpeechApiStore.speak(event.key);
}

const confirmBlockCreation = () => {
  let declareCodeBlockParamsInput = {
    variableNameParam: {
      id: 3,
      label: t('CDCBC_SCRIPT_METODO_CBC_NAME'),
      value: inputVariableNameParam.value,
      paramDirection: 'input'
    },
    variableTypeParam: {
      id: 4,
      label: t('CDCBC_SCRIPT_METODO_CBC_TYPE'),
      value: '',
      type: inputVariableTypeParam.value,
      speechLabel: '',
      hasTranslation: true,
      paramDirection: 'input'
    },
    variableInitValueParam: {
      id: 4,
      label: t('CDCBC_SCRIPT_METODO_CBC_VALUE'),
      value: inputInitValueParam.value,
      paramDirection: 'input'
    }
  } as DeclareCodeBlockParams

  if (variableTypeInput.value) {
    declareCodeBlockParamsInput.variableTypeParam.type = variableTypeInput.value.dataOptionType
    declareCodeBlockParamsInput.variableTypeParam.value = t(variableTypeInput.value.dataViewLabel)
    declareCodeBlockParamsInput.variableTypeParam.speechLabel = variableTypeInput.value.dataViewLabel
    declareCodeBlockParamsInput.variableTypeParam.valueHasTranslation = true
  }

  let newDeclare = new DeclareCodeBlock({
    parentCodeBlockType: ECodeBlockTypes.ROOT,
    declareCodeBlockParams: declareCodeBlockParamsInput
  })
  emit('codeBlockCreated', newDeclare)
  webSpeechApiStore.speak(t('CDCBC_SPK_CREATEBLOCK_CONFIRMED', { line: String(props.lineNumber)}))
  //console.log({line: String(props.createdLine)})
  emit('cancelBlockCreation')
}

// Emits
const emit = defineEmits<{
  (e: 'codeBlockCreated', codeBlockData: TCodeBlock): void
  (e: 'cancelBlockCreation'): void
}>()


const FALLBACK_TYPE_LABELS: Record<string, string> = {
  INT: 'entero',
  CHAR: 'caracter',
  BOOLEAN: 'booleano',
  FLOAT: 'flotante',
  STRING: 'cadena'
}
const currentTypeLabel = () => {
  // Si el select ya envió un dataViewLabel, úsalo (suele ser una key i18n)
  if (variableTypeInput.value?.dataViewLabel) {
    return t(variableTypeInput.value.dataViewLabel) as string
  }
  // Si no, toma el enum actual y mapea a un label en español
  const key = String(inputVariableTypeParam.value)
  return FALLBACK_TYPE_LABELS[key] ?? key.toLowerCase()
}
// Watchers
watch(() => keyBoardHandlerStore.currentEvent, (newValue) => {
  if (newValue.eventName == 'Tab' || newValue.eventName == 'Shift+Tab') {
    if (newValue.eventName == 'Tab') {
      createDeclareCodeBlockControls.value.activeIndex++
      if (createDeclareCodeBlockControls.value.activeIndex > 2) {
        createDeclareCodeBlockControls.value.activeIndex = 0
      }
    } else {
      createDeclareCodeBlockControls.value.activeIndex--
      if (createDeclareCodeBlockControls.value.activeIndex < 0) {
        createDeclareCodeBlockControls.value.activeIndex = 2
      }
    }

    if (createDeclareCodeBlockControls.value.activeIndex === 0) {
      webSpeechApiStore.cancel()
      webSpeechApiStore.speak(`${t('CDCBC_SPK_NAME_SELECTED')} ${(inputVariableNameParam.value)}`)
      console.log(inputVariableNameParam.value)
      createDeclareCodeBlockControls.value.variableNameFocus = true
      createDeclareCodeBlockControls.value.variableTypeFocus = false
      createDeclareCodeBlockControls.value.variableInitValueFocus = false
      inputValorInicialTxtRef.value?.blur()
      inputNombreVariableTxtRef.value?.focus()
    } else if (createDeclareCodeBlockControls.value.activeIndex === 1) {
      webSpeechApiStore.cancel()
      webSpeechApiStore.speak(`${t('CDCBC_SPK_TYPE_SELECTED')} ${currentTypeLabel()}`)
      console.log(inputVariableTypeParam.value)
      createDeclareCodeBlockControls.value.variableNameFocus = false
      createDeclareCodeBlockControls.value.variableTypeFocus = true
      createDeclareCodeBlockControls.value.variableInitValueFocus = false
      inputValorInicialTxtRef.value?.blur()
      inputNombreVariableTxtRef.value?.blur()
    } else if (createDeclareCodeBlockControls.value.activeIndex === 2) {
      webSpeechApiStore.cancel()
      webSpeechApiStore.speak(`${t('CDCBC_SPK_INITIAL_SELECTED')} ${(inputInitValueParam.value)}`)
      createDeclareCodeBlockControls.value.variableNameFocus = false
      createDeclareCodeBlockControls.value.variableTypeFocus = false
      createDeclareCodeBlockControls.value.variableInitValueFocus = true
      inputValorInicialTxtRef.value?.focus()
      inputNombreVariableTxtRef.value?.blur()
    }
  }
})

watch(() => inputVariableNameParam.value, () => {
  inputVariableNameParam.value = inputVariableNameParam.value.toUpperCase();
})


// Lifecycle
onMounted(() => {
  setTimeout(() => {
    webSpeechApiStore.cancel()
    webSpeechApiStore.speak(t('CDCBC_SPK_CREATEBLOCK'))
    inputNombreVariableTxtRef.value?.focus()
  }, 300)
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
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleEscape)
})
</script>

<style>
.createBlockContainer {
  display: block;
}
</style>
