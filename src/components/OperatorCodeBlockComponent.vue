<template>
  <div class="operatorCodeBlockContainer">
    <div class="operatorCodeBlockName">
      <label for="">{{$t('OCBC_NAME_LABEL')}}</label>
      <input type="text" v-model="input2">
    </div>
    <div class="opetatorCodeBlockElementsContainer">
      <div class="operatorElementContainer" v-for="(elementItem, index) in operator.operatorCodeBlockElements"
        :key="index">
        <div class="operator" v-if="true">
          <!-- <InputOrVariableCodeBlockComponent :variable="{
        variableCodeBlockId: 1,
        variableCodeBlockName: 'var12',
        variableCodeBlockType: EVariablesDataTypeLabels.INT,
        variableCodeBlockValue: '123'
      }" /> -->
        </div>
        <div class="operator" v-else>
          <OperatorCodeBlockComponent :operator="{
            operatorCodeBlockId: 1,
            operatorCodeBlockName: 'a12',
            operatorCodeBlockSign: '+',
            operatorCodeBlockType: EOperatorsTypes.LOGICAL,
            operatorCodeBlockElements: []
          }" />
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

export interface TOperatorCodeBlockProps {
  operator: TOperatorCodeBlock
}
//Props
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = withDefaults(defineProps<TOperatorCodeBlockProps>(), {

});

//Data
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const input1 = ref('');
const input2 = ref('');
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const input3 = ref('');

//Methods

//Emits


// const emit = defineEmits(['codeBlockOk'])

</script>

<script lang="ts">

import { TOperatorCodeBlock, EOperatorsTypes } from 'src/types/CustomTypes';
import { defineComponent, ref } from 'vue'

export default defineComponent({
  name: 'OperatorCodeBlockComponent'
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
}

.operatorCodeBlockValue {
  display: flex;
  flex-direction: column;
}
</style>
