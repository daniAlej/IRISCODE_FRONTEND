<template>
  <div class="datatypeCodeBlockContainer">
    <div class="datatypeCodeBlockName">
        <CustomAutoCompleteComponent customAutocompleteName="SDTCB_COMPONENT_NAME"
        :inputOptions="datatypesToTCustomSelectDataOptions" :hasFocus="hasFocus"
        @emitSelectedOption="(selectedOption) => handleSelectedOption(selectedOption)" />
    </div>
  </div>
</template>

<script setup lang="ts">

export interface TSelectDataTypeCodeBlockProps {
  //datatype: TDataTypeCodeBlock
  datatypeCodeBlockName: string;
  hasFocus: boolean;
}
//Props

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = withDefaults(defineProps<TSelectDataTypeCodeBlockProps>(), {

});

//Data



//#region Methods

const handleSelectedOption = (selectedOption: TCustomSelectDataOption) => {
  console.log('selectedOption in parent')
  console.log(selectedOption)

  emit('emitUpdatedData', selectedOption)

}



//#endregion Methods


//#region Computed

const datatypesToTCustomSelectDataOptions = computed(() => {

  return variablesDataTypesOptionsDefinition
})

//#endregion Computed

//#region emits


const emit = defineEmits<{
  (e: 'emitUpdatedData', updatedData: TCustomSelectDataOption): void
}>()

//#endregion emits

</script>

<script lang="ts">

import { TCustomSelectDataOption } from 'src/types/CustomTypes';
import { computed, defineComponent } from 'vue'
import CustomAutoCompleteComponent from './CustomAutoCompleteComponent.vue';


import { variablesDataTypesOptionsDefinition } from 'src/constants/VariablesDataTypesOptionsDefinitions';

export default defineComponent({
  name: 'SelectDataTypeCodeBlockComponent'
})
</script>

<style>
.datatypeCodeBlockContainer {
  display: flex;
  flex-direction: column;
}

.datatypeCodeBlockType {
  display: flex;
  flex-direction: column;
}

.datatypeCodeBlockName {
  display: flex;
  flex-direction: column;
  height: 300px;
}

.datatypeCodeBlockValue {
  display: flex;
  flex-direction: column;
}
</style>
