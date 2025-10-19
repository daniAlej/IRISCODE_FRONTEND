<template>
  <div class="operatorCodeBlockContainer">
    <div class="operatorCodeBlockName">
        <CustomAutoCompleteComponent customAutocompleteName="SOCB_COMPONENT_NAME"
        :inputOptions="operatorsToTCustomSelectDataOptions" :hasFocus="hasFocus"
        @emitSelectedOption="(selectedOption) => handleSelectedOption(selectedOption)" />
    </div>
  </div>
</template>

<script setup lang="ts">

export interface TOperatorCodeBlockProps {
  //operator: TOperatorCodeBlock
  operatorCodeBlockName: string;
  hasFocus: boolean;
  operatorsType: EOperatorsTypes
}
//Props

const props = withDefaults(defineProps<TOperatorCodeBlockProps>(), {

});

//Data



//#region Methods

const handleSelectedOption = (selectedOption: TCustomSelectDataOption) => {
  console.log('selectedOption in parent')
  console.log(selectedOption)

  emit('emitUpdatedData', selectedOption.tag as TOperator)

}



//#endregion Methods


//#region Computed

const operatorsToTCustomSelectDataOptions = computed(() => {

  let selectableOperators = [] as TOperator[]

  switch (props.operatorsType) {
    case EOperatorsTypes.ARITHMETIC:
      selectableOperators = getArithmeticOperators();
      break
    case EOperatorsTypes.LOGICAL:
      selectableOperators = getLogicalOperators();
      break
    case EOperatorsTypes.ASSIGNMENT:
      selectableOperators = getAssignmentOperators();
      break
    case EOperatorsTypes.BITWISE:
      selectableOperators = getBitwiseOperators();
      break
    case EOperatorsTypes.RELATIONAL:
      selectableOperators = getRelationalOperators();
      break
  }

  const opsAsDataOptions = selectableOperators.map((operatorItem, index) => {
    return {
      dataGuid: uuidv4(),
      dataIndex: index,
      dataViewLabel: operatorItem.operatorViewLabel,
      dataSpeechLabel: operatorItem.operatorSpeechLabel,
      dataDescription: operatorItem.operatorHint,
      hasTranslate: true,
      active: false,
      tag: operatorItem
    }
  }) as TCustomSelectDataOption[]

  return opsAsDataOptions
})

//#endregion Computed

//#region emits


const emit = defineEmits<{
  (e: 'emitUpdatedData', updatedData: TOperator): void
}>()

//#endregion emits

</script>

<script lang="ts">

import { EOperatorsTypes, TCustomSelectDataOption, TOperator } from 'src/types/CustomTypes';
import { computed, defineComponent } from 'vue'
import CustomAutoCompleteComponent from './CustomAutoCompleteComponent.vue';
import { getArithmeticOperators, getAssignmentOperators, getBitwiseOperators, getLogicalOperators, getRelationalOperators } from 'src/constants/OperatorsDefinitions';
import { v4 as uuidv4 } from 'uuid';

export default defineComponent({
  name: 'SelectOperatorCodeBlockComponent'
})
</script>

<style>
.operatorCodeBlockContainer {
  display: flex;
  flex-direction: column;
}

.operatorCodeBlockType {
  display: flex;
  flex-direction: column;
}

.operatorCodeBlockName {
  display: flex;
  flex-direction: column;
  height: 300px;
}

.operatorCodeBlockValue {
  display: flex;
  flex-direction: column;
}
</style>
