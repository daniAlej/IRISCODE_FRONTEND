<template>
  <div class="customAutoCompleteContainer">
    <div class="customAutoCompleteBlock">
      <label for="">{{ $t(customAutocompleteName) }}</label>
      <input class="customAutoCompleteInput" type="text" v-model="inputSelectedOptionLabel" disabled>
      <div class="customAutoCompleteListContainer">
        <div class="customAutoCompleteList" v-if="customSelectOptions.length > 0">
          <p :class="{ 'activeOption': option.active, 'inactiveOption': !option.active, 'option': true }"
            v-for="(option, index) in dataArray" :key="index">
            <!-- {{ option.dataViewLabel }} -->
            {{ option.hasTranslate ? $t(option.dataViewLabel) : option.dataViewLabel }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

import { useI18n } from 'vue-i18n'

//#region props
export interface TCustomAutoCompleteProps {
  customAutocompleteName: string,
  hasFocus: boolean,
  inputOptions: TCustomSelectDataOption[]
}


const { t } = useI18n()



// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = withDefaults(defineProps<TCustomAutoCompleteProps>(), {

});

//#endregion props

//#region Data

const keyBoardHandlerStore = useKeyBoardHandlerStore();

const webSpeechApiStore = useWebSpeechApiStore();

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const inputSelectedOptionLabel = ref(t('CACC_SELECT_VARIABLE'));


const itemsPerlist = 5;  //TODO: Para no depender del dataArray como intermedio y tener todos los elementos del autocomplete visibles para el vidente utilizar un contenedor de heght fijo y ayudarse de overflow-y para que se muestre un scroll, ademas hacer lo del focus que se hizo en el codeBlockComponent para fijar el foco sobre la opcion escogida

const customSelectOptions = ref<TCustomSelectDataOption[]>([])

const dataArray = ref<TCustomSelectDataOption[]>([])

const selectedOption = ref<null | TCustomSelectDataOption | undefined>(null)

const selectedOptionIndex = ref<number>(0)

//#endregion Data

//#region Methods


//#endregion Methods

//#region Computed

// const computedSelectedOption = computed((index) => props.inputOptions.find(option => option.variableId == index))

//#endregion Computed

//#region emits
const emit = defineEmits<{
  (e: 'emitSelectedOption', selectedOption: TCustomSelectDataOption): void
}>()

//#endregion emits

//#region Watchers


watch(
  () => keyBoardHandlerStore.currentEvent,
  (newValue, oldValue) => {
    if (newValue.eventName != 'nullEvent' && props.hasFocus) {
      let activeIndex = 0;
      activeIndex = dataArray.value.findIndex((item) => item.active);
      if (newValue.eventName == 'ArrowUp') {
        console.log(props.customAutocompleteName + ' ArrowUp event')
        if (activeIndex == 0) {
          let globalActiveIndex = 0;
          globalActiveIndex = customSelectOptions.value.findIndex(item => item.dataIndex == dataArray.value[activeIndex].dataIndex)
          if (globalActiveIndex > 0) {
            // console.log('if (globalActiveIndex > 0) {')
            // console.log('activeIndex')
            // console.log(activeIndex)
            // console.log('globalActiveIndex')
            // console.log(globalActiveIndex)
            dataArray.value = customSelectOptions.value.slice(globalActiveIndex - 1, globalActiveIndex + itemsPerlist - 1)
            // console.log('dataArray.value')
            // console.log(...dataArray.value)
            // console.log('customSelectOptions')
            // console.log(...customSelectOptions.value)
            // console.log('st 1')
            activeIndex = dataArray.value.findIndex((item) => item.active);
            // console.log('activeIndex')
            // console.log(activeIndex)
            // console.log('st 2')
            dataArray.value[activeIndex].active = false;
            //console.log('st 3')
            dataArray.value[activeIndex - 1].active = true;
            webSpeechApiStore.speak(t('CACC_CURRENT_VALUE') + t(dataArray.value[activeIndex - 1].dataViewLabel))
            selectedOptionIndex.value = dataArray.value[activeIndex - 1].dataIndex

            //console.log('st 4')
          }
          else {
            //console.log('else globalActiveIndex==0')
            // console.log('customSelectOptions')
            // console.log(...customSelectOptions.value)
            dataArray.value[0].active = false;

            dataArray.value = customSelectOptions.value.slice(-itemsPerlist)


            // console.log('globalActiveIndex')
            // console.log(globalActiveIndex)

            // console.log('customSelectOptions')
            // console.log(...customSelectOptions.value)
            dataArray.value[dataArray.value.length - 1].active = true;

            webSpeechApiStore.speak(t('CACC_CURRENT_VALUE') + t(dataArray.value[dataArray.value.length - 1].dataViewLabel))
            selectedOptionIndex.value = dataArray.value[dataArray.value.length - 1].dataIndex
            // console.log('customSelectOptions')
            // console.log(...customSelectOptions.value)
          }
        }
        else {
          dataArray.value[activeIndex].active = false;
          dataArray.value[activeIndex - 1].active = true;
          webSpeechApiStore.speak(t('CACC_CURRENT_VALUE') + t(dataArray.value[activeIndex - 1].dataViewLabel))
          selectedOptionIndex.value = dataArray.value[activeIndex - 1].dataIndex
        }



      }

      if (newValue.eventName == 'ArrowDown') {
        console.log(props.customAutocompleteName + ' ArrowDown event')
        if (activeIndex >= dataArray.value.length - 1) {

          let globalActiveIndex = 0;
          globalActiveIndex = customSelectOptions.value.findIndex(item => item.dataIndex == dataArray.value[activeIndex].dataIndex)

          if (globalActiveIndex < customSelectOptions.value.length - 1) {

            dataArray.value = customSelectOptions.value.slice(globalActiveIndex - itemsPerlist + 2, globalActiveIndex + 2)
            activeIndex = dataArray.value.findIndex((item) => item.active);
            dataArray.value[activeIndex].active = false;
            dataArray.value[activeIndex + 1].active = true;
            webSpeechApiStore.speak(t('CACC_CURRENT_VALUE') + t(dataArray.value[activeIndex + 1].dataViewLabel))
            selectedOptionIndex.value = dataArray.value[activeIndex + 1].dataIndex
          }
          else {
            dataArray.value[activeIndex].active = false;
            dataArray.value = customSelectOptions.value.slice(0, itemsPerlist)
            dataArray.value[0].active = true;
            webSpeechApiStore.speak(t('CACC_CURRENT_VALUE') + t(dataArray.value[0].dataViewLabel))
            selectedOptionIndex.value = dataArray.value[0].dataIndex
          }


        }
        else {
          dataArray.value[activeIndex].active = false;
          dataArray.value[activeIndex + 1].active = true;
          webSpeechApiStore.speak(t('CACC_CURRENT_VALUE') + t(dataArray.value[activeIndex + 1].dataViewLabel))
          selectedOptionIndex.value = dataArray.value[activeIndex + 1].dataIndex
        }

      }
      if (newValue.eventName == 'Enter') {
        console.log('Enter event CustomAutocomplete')
        selectedOption.value = dataArray.value.find(option => option.active)
        //console.log({ ...selectedOption.value })

        if (selectedOption.value != null) {
          inputSelectedOptionLabel.value = t(selectedOption.value.dataViewLabel)
          //webSpeechApiStore.speak('Opción seleccionada ' + selectedOption.value.dataViewLabel)
          if (selectedOption.value.hasTranslate) {
            webSpeechApiStore.speak(t('CACC_OPTION_SELECTED') + t(selectedOption.value.dataSpeechLabel))
          }
          else {

            webSpeechApiStore.speak(t('CACC_OPTION_SELECTED') + selectedOption.value.dataSpeechLabel)
          }
          emit('emitSelectedOption', selectedOption.value)
        }


      }
    }
  }
)

//#endregion Watchers

//#region LifeCycle hooks

onMounted(() => {

  // customSelectOptions.value = [
  //   { dataIndex: 0, description: 'An option 1', active: true },
  //   { dataIndex: 1, description: 'An option 2', active: false },
  //   { dataIndex: 2, description: 'An option 3', active: false },
  //   { dataIndex: 3, description: 'An option 4', active: false },
  //   { dataIndex: 4, description: 'An option 5', active: false },
  //   { dataIndex: 5, description: 'An option 6', active: false },
  //   { dataIndex: 6, description: 'An option 7', active: false },
  //   { dataIndex: 7, description: 'An option 8', active: false },
  //   { dataIndex: 8, description: 'An option 9', active: false },
  // ]




  // const internalOptions = props.inputOptions.map((option, index) => {
  //   if ('variableId' in option) { // Verifica si la propiedad 'variableId' está presente
  //     return { dataIndex: option.variableId, description: option.variableName, active: index === 0 };
  //   } else {
  //     // Maneja el caso si es un TOperator (no tiene 'variableId')
  //     // Aquí puedes devolver un objeto con valores predeterminados o hacer lo que sea necesario
  //     return { dataIndex: option.operatorId, description: option.operatorName, active: index === 0 };
  //   }

  // })

  // console.log('internalOptions')
  // console.log(internalOptions)

  //customSelectOptions.value = internalOptions as TCustomSelectDataOption[];
  customSelectOptions.value = props.inputOptions.map((optionItem, index) => {
    return {
      dataGuid: uuidv4(),
      dataIndex: index,
      dataViewLabel: optionItem.dataViewLabel,
      dataSpeechLabel: optionItem.dataSpeechLabel,
      dataDescription: optionItem.dataDescription,
      hasTranslate: optionItem.hasTranslate,
      active: false,
      dataOptionType: optionItem.dataOptionType,
      tag: optionItem.tag
    }

  }) as TCustomSelectDataOption[];
  if (customSelectOptions.value.length > 0) {
    customSelectOptions.value[0].active = true;
  }


  dataArray.value = customSelectOptions.value.slice(0, itemsPerlist)

  selectedOption.value = props.inputOptions[0]

  //selectedOptionIndex.value = selectedOption.value.variableId

});

//#endregion LifeCycle hooks

</script>

<script lang="ts">

import { useKeyBoardHandlerStore } from 'src/stores/keyboard-handler-store';
import { TCustomSelectDataOption } from 'src/types/CustomTypes';
import { defineComponent, onMounted, ref, watch } from 'vue'
import { v4 as uuidv4 } from 'uuid';
import { useWebSpeechApiStore } from 'src/stores/speech-synthesis-store';

export default defineComponent({
  name: 'CustomAutoCompleteComponent'
})
</script>

<style>
.customAutoCompleteContainer {
  display: flex;
  flex-direction: column;

}

.customAutoCompleteBlock {
  display: flex;
  flex-direction: column;

}

/* .customAutoCompleteInput {} */

.customAutoCompleteListContainer {
  /* max-height: 10em; */
  overflow-y: auto;

}

.customAutoCompleteList {
  background-color: black;
  color: white;
  /* top: 100%;
  position: absolute;
  z-index: 100; */
}

.activeOption {
  background-color: blue;
  height: 2em;
}

.inactiveOption {
  background-color: black;
}

.option {
  min-width: 30px;
  padding: 5px;
}
</style>
