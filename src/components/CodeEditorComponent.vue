
<template>
  <div class="workingArea" tabindex="0">
    <div class="container">
      <div class="stickyDiv">
        <div class="stickyHeader">
          <p style="font-size: 35px;">
            {{ $t('CEDC_HEADER_FILE_LABEL') }}
            {{ nombreArchivo }}
          </p>
        </div>
        <div class="stickyNav">

          <div class="navRow">
            <div class="select">
              <select>
                <option>{{ $t('CEDC_SELECT_FILE_LABEL') }}</option>
                <option>{{$t('CEDC_MENU_FILE_OPTION')}}</option>

              </select>
            </div>
            <div class="select">
              <select>
                <option>{{$t('CEDC_MENU_EDIT')}}</option>
                <option>{{$t('CEDC_MENU_EDIT_OPTION')}}</option>
              </select>
            </div>
            <div class="select">
              <select>
                <option>{{$t('CEDC_MENU_VIEW')}}</option>
                <option>{{$t('CEDC_MENU_VIEW_OPTION')}}</option>
              </select>
            </div>
            <div class="select">
              <select>
                <option>{{$t('CEDC_MENU_INSERT')}}</option>
                <option>{{$t('CEDC_MENU_INSERT_OPTION')}}</option>
              </select>
            </div>
            <div class="select">
              <select>
                <option>{{$t('CEDC_MENU_CELL')}}</option>
                <option>{{$t('CEDC_MENU_CELL_OPTION')}}</option>
              </select>
            </div>
            <div class="select">
              <select>
                <option>{{$t('CEDC_MENU_SHELL')}}</option>
                <option>{{$t('CEDC_MENU_SHELL_OPTION')}}</option>
              </select>
            </div>
          </div>
          <div class="navRow">
            <div class="select">
              <button>{{$t('CEDC_BNT_OPEN')}}</button>
            </div>
            <div class="select">
              <!-- <button>Guardar</button> -->
              <button @click="handleGuardar">Guardar</button>
            </div>
            <div class="select">
              <button @click="ejecutarConvertir">Ejecutar</button>
            </div>
            <div class="select">
              <button @click="showDialog = !showDialog">Descargar</button>
            </div>
            <div class="select" style="margin-left: 30px;">
              <button @click="imprimirRef">Agregar</button>
            </div>
          </div>
        </div>
      </div>
      <div class="codeBlockFileContainer" v-if="codeFileData">

        <CodeBlocksFileComponent :fileName="codeBlockFileName" :execute="executeScript" :codeFileData="codeFileData"
          @executeEndEvent="handleExecuteEnd" />

      </div>
      <div class="dialogsContainer">
        <section class="createDeclareBlockDialog">
          <q-dialog v-model="showDialog" persistent full-width>
            <!-- <CreateCodeBlockComponent :type="ECodeBlockTypes.IF"
              @codeBlockOk="(codeBlockString) => codeBlockOkString(codeBlockString)"
              @codeBlockCreated="(codeBlockData) => codeBlockCreated(codeBlockData)" /> -->
          </q-dialog>
        </section>
      </div>
    </div>
  </div>
</template>

<script lang='ts'>
export default {
  name: 'CodeEditorComponent',
  inheritAttrs: false,
  customOptions: {}
}
</script>

<script setup lang='ts'>

import { onMounted, ref } from 'vue';
import CodeBlocksFileComponent from './CodeBlocksFileComponent.vue';
import { TCodeBlock, TExplorerCodeFile } from './../types/CustomTypes'
import { api } from 'src/boot/axios';







//import CreateCodeBlockComponent from './../components/CreateCodeBlockComponent.vue'


export interface TCodeBlockFileProps {
  fileId: string
}



const props = withDefaults(defineProps<TCodeBlockFileProps>(), {

});


//Data
const nombreArchivo = ref('Archivo 1')

const showDialog = ref(false)


const executeScript = ref<boolean>(false)



// const rootBlock =
//   ref<TCodeBlock>(
//     {
//       codeBlockType: ECodeBlockTypes.ROOT,
//       activeCodeBlock: true,
//       codeBlockId: -1,
//       codeBlockLabel: ECodeBlockLabels.ROOT,
//       canHaveChilds: true,
//       codeBlockParams: [{ id: 1, value: 'x' }],
//       hasFocus: false,
//       codeBlockChilds: [
//         {
//           codeBlockType: ECodeBlockTypes.IF,
//           activeCodeBlock: false,
//           codeBlockId: 1,
//           codeBlockLabel: ECodeBlockLabels.IF,
//           canHaveChilds: true,
//           codeBlockParams: [{ id: 1, value: 'x', label: 'Entrada1' }, { id: 2, value: '==', label: 'Entrada2' }, { id: 3, value: '2', label: 'Entrada3' }],
//           hasFocus: true,
//           codeBlockChilds:
//             [
//               {
//                 codeBlockType: ECodeBlockTypes.IF,
//                 activeCodeBlock: false,
//                 codeBlockId: 7,
//                 codeBlockLabel: ECodeBlockLabels.IF,
//                 canHaveChilds: true,
//                 codeBlockParams: [{ id: 1, value: 'z' }, { id: 2, value: '>' }, { id: 3, value: '5' }],
//                 hasFocus: false,
//                 codeBlockChilds: [
//                   {
//                     codeBlockType: ECodeBlockTypes.IF,
//                     activeCodeBlock: false,
//                     codeBlockId: 17,
//                     codeBlockLabel: ECodeBlockLabels.IF,
//                     canHaveChilds: true,
//                     codeBlockParams: [{ id: 1, value: 'y' }, { id: 2, value: '==' }, { id: 3, value: '5', paramDirection: 'output' }],
//                     hasFocus: false,
//                     codeBlockChilds: [],
//                   }
//                 ]
//               },
//               {
//                 codeBlockType: ECodeBlockTypes.WHILE,
//                 activeCodeBlock: false,
//                 codeBlockId: 47,
//                 codeBlockLabel: ECodeBlockLabels.WHILE,
//                 canHaveChilds: true,
//                 codeBlockParams: [{ id: 1, value: 'x' }, { id: 2, value: '<' }, { id: 3, value: '10' }],
//                 hasFocus: false,
//                 codeBlockChilds: [
//                   {
//                     codeBlockType: ECodeBlockTypes.IF,
//                     activeCodeBlock: false,
//                     codeBlockId: 44,
//                     codeBlockLabel: ECodeBlockLabels.IF,
//                     canHaveChilds: true,
//                     codeBlockParams: [{ id: 1, value: 'x' }, { id: 2, value: '!=' }, { id: 3, value: '20' }],
//                     hasFocus: false,
//                     codeBlockChilds: []
//                   }
//                 ]
//               },
//             ]
//         },
//         {
//           codeBlockType: ECodeBlockTypes.INPUT,
//           activeCodeBlock: false,
//           codeBlockId: 2,
//           codeBlockLabel: ECodeBlockLabels.INPUT,
//           canHaveChilds: false,
//           codeBlockParams: [{ id: 1, value: 'x' }],
//           hasFocus: false,
//           codeBlockChilds: []
//         },
//         {
//           codeBlockType: ECodeBlockTypes.OUTPUT,
//           activeCodeBlock: false,
//           codeBlockId: 79,
//           codeBlockLabel: ECodeBlockLabels.OUTPUT,
//           canHaveChilds: false,
//           codeBlockParams: [{ id: 1, value: 'x' }],
//           hasFocus: false,
//           codeBlockChilds: []
//         },
//         {
//           codeBlockType: ECodeBlockTypes.IF,
//           activeCodeBlock: false,
//           codeBlockId: 3,
//           codeBlockLabel: ECodeBlockLabels.IF,
//           canHaveChilds: true,
//           codeBlockParams: [{ id: 1, value: 'x' }, { id: 2, value: '>' }, { id: 3, value: '25' }],
//           hasFocus: false,
//           codeBlockChilds:
//             [{
//               codeBlockType: ECodeBlockTypes.IF,
//               activeCodeBlock: false,
//               codeBlockId: 18,
//               codeBlockLabel: ECodeBlockLabels.IF,
//               canHaveChilds: true,
//               codeBlockParams: [{ id: 1, value: 'x' }, { id: 2, value: '==' }, { id: 3, value: '0' }],
//               hasFocus: false,
//               codeBlockChilds:
//                 [
//                   {
//                     codeBlockType: ECodeBlockTypes.DECLARE,
//                     activeCodeBlock: false,
//                     codeBlockId: 23,
//                     codeBlockLabel: ECodeBlockLabels.DECLARE,
//                     canHaveChilds: false,
//                     codeBlockParams: [{ id: 1, value: 'x' }, { id: 2, value: '8' }],
//                     hasFocus: false,
//                     codeBlockChilds: []
//                   },
//                 ]
//             }]
//         },
//         {
//           codeBlockType: ECodeBlockTypes.IF,
//           activeCodeBlock: false,
//           codeBlockId: 4,
//           codeBlockLabel: ECodeBlockLabels.IF,
//           canHaveChilds: true,
//           codeBlockParams: [{ id: 1, value: 'x' }, { id: 2, value: '>' }, { id: 3, value: '100' }],
//           hasFocus: false,
//           codeBlockChilds: []
//         },
//       ]
//     }

//   )


//Methods



const handleExecuteEnd = () => {
  console.log('---------------------------------------')
  executeScript.value = false;
}



const codeBlockFileName = ref<string>('main');
const codeFileData = ref<TCodeBlock>();
const codeFileResponse = ref<TExplorerCodeFile>({} as TExplorerCodeFile);

const imprimirRef = () => {

  console.log('blocksArray')
  //console.log(rootBlock)
  console.log('blocksArray.value')
  //console.log(rootBlock.value)
  // blocksArray.value[0].codeBlockType = 'sadsaasd'
  // console.log(blocksArray.value)
}


const ejecutarConvertir = () => {
  //let stringPython2 = convertirArbolObjeto(blocksArray.value, '')

  //TODO: se comenta para agregar el root Component, arreglar
  //let stringPython2 = convertirArbolObjeto(rootBlock.value, '')
  //console.log(stringPython2)
  console.log('dasssssssssssss')
  executeScript.value = true;
}



const loadCodeFileById = () => {
  api.get('/api/codefile/' + props.fileId)
    .then((response) => {

      codeFileData.value = response.data.codefiles.fileContents
      codeFileResponse.value = response.data.codefiles
      nombreArchivo.value = response.data.codefiles.filename
      console.log('codeFileData.value')
      console.log(codeFileData.value)

    })
    .catch(() => {
      console.log('error')
    })
}

const handleGuardar = () => {
  updateCodeFileById()
}

const updateCodeFileById = () => {
  api.put('/api/codefile/' + props.fileId, codeFileResponse.value)
    .then((response) => {


      console.log('codeFileData updated')
      // console.log(codeFileData.value)

    })
    .catch(() => {
      console.log('error')
    })
}



onMounted(() => {

  loadCodeFileById()

});



</script>

<style>
.stickyNav {
  display: flex;
  flex-direction: column;
  margin-bottom: 10px;
  z-index: 200;
}

.stickyDiv {
  position: -webkit-sticky;
  /* Safari */
  position: sticky;
  top: -1px;
  z-index: 200;
  background-color: gray;
}

.navRow {
  display: flex;
}

/* .cellContainer
  {
    position: relative;
    top: 500px;
  } */
/* .codeBlockFileContainer {
  border: 1px solid black;
  padding: 1em;
} */
</style>
