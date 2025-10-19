<template>
  <div class="variableCodeBlockContainer">
    <div class="variableCodeBlockName">
        <CustomAutoCompleteComponent :customAutocompleteName="$t('SVCB_COMPONENT_NAME')"
        :inputOptions="variablesToTCustomSelectDataOptions" :hasFocus="hasFocus"
        @emitSelectedOption="(selectedOption) => handleSelectedVariableOption(selectedOption)" />
    </div>
  </div>
</template>

<script setup lang="ts">

//#region Props
export interface TVariableCodeBlockProps {
  variableCodeBlockName: string;
  hasFocus: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = withDefaults(defineProps<TVariableCodeBlockProps>(), {

});

//#endregion Props

//#region Data


const workspaceStore = useWorkspaceStore();


//#endregion Data

//#region Methods


const handleSelectedVariableOption = (selectedOption: TCustomSelectDataOption) => {
  console.log('selectedOption in parent')
  console.log(selectedOption)
  const selectedInputVariable = selectedOption.tag as TVariable;

  emit('emitUpdatedData', selectedInputVariable)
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



//#region emits


const emit = defineEmits<{
  (e: 'emitUpdatedData', updatedData: TVariable): void
}>()

//#endregion emits



</script>

<script lang="ts">

import { TCustomSelectDataOption, TVariable } from 'src/types/CustomTypes';
import { computed, defineComponent } from 'vue'
import CustomAutoCompleteComponent from './CustomAutoCompleteComponent.vue';
import { useWorkspaceStore } from 'src/stores/workspace-store';
import { v4 as uuidv4 } from 'uuid';


export default defineComponent({
  name: 'SelectVariableCodeBlockComponent'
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
