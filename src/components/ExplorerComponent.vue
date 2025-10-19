<template>
  <div class="explorerComponent" tabindex="0">
    <div class="container">
      <div class="stickyDiv">
        <div class="stickyHeader">
          <p style="font-size: 35px;">
            {{$t('EXPC_TITLE')}}
          </p>
        </div>
        <div class="stickyNav">

          <div class="navRow">
            <!-- <div class="select">
              <select>
                <option>Archivo</option>
                <option>Nuevo</option>
              </select>
            </div>
            <div class="select">
              <select>
                <option>Editar</option>
                <option>With options</option>
              </select>
            </div> -->
            <div class="select">
              <input type="button" :value="t('EXPC_BTN_NEW')" @click="handleCreateFile">
            </div>

          </div>

        </div>
      </div>


      <div class="fileExplorerContainer">
        <table class="fileExporerTable">
          <tr class="fileExplorerTR">
            <th class="fileNameCol">{{$t('EXPC_FILE_NAME')}}</th>
            <th class="fileCreatedCol">{{$t('EXPC_FILE_CREATED')}}</th>
            <th class="fileUpdatedCol">{{$t('EXPC_FILE_UPDATED')}}</th>
          </tr>
          <tr class="fileExplorerRowItem" :class="{
            // 'blockContainer': codeBlockModelValue.codeBlockType != ECodeBlockTypes.ROOT && codeBlockModelValue.codeBlockType != ECodeBlockTypes.FILE,
            'fileExplorerRowItem': true,
            'fileExplorerRowItemActive': fileItem.fileFocused,
          }" v-for="(fileItem, index) in fileExplorerData" :key="index">
            <th class="fileNameCol">{{ fileItem.filename }}</th>
            <th class="fileCreatedCol">{{ fileItem.fileCreated }}</th>
            <th class="fileUpdatedCol">{{ fileItem.fileUpdated }}</th>
          </tr>
        </table>
      </div>

    </div>
    <section class="createCodeFileDialog">
      <q-dialog v-model="showCreateFile" persistent full-width full-height>
        <div class="createBlockContainer">
          <q-card>
            <q-card-section>
              <div class="text-h6">{{$t('EXPC_CREATE_FILE')}}</div>
            </q-card-section>
            <q-card-section class="q-pt-none">
              <div class="q-pa-md">
                <div class="row">
                  <!-- Crear un componente que permita mediante selects o inputs el valor del parametro -->

                  <div class="col">
                    <div class="parametro">
                      <label for="">{{$t('EXPC_LABEL_FILE_NAME')}}</label>
                      <input type="text" v-model="inputFileName">

                    </div>
                  </div>
                  <div class="col">
                    <div class="parametro">

                    </div>
                  </div>
                  <div class="col">

                  </div>
                </div>
              </div>
            </q-card-section>
            <q-card-actions align="right" class="bg-white text-teal">
              <q-btn color="secondary" label="OK" @click="confirmFileCreation" />
            </q-card-actions>
          </q-card>

        </div>
      </q-dialog>
    </section>
    <section class="deleteCodeFileDialog">
      <q-dialog v-model="showDeleteFile" persistent full-width full-height>
        <div class="createBlockContainer">
          <q-card>
            <q-card-section>
              <div class="text-h6">{{$t('EXPC_LABEL_FILE_DELETED')}} {{ fileExplorerData[focusedIndex].filename }}</div>
            </q-card-section>
            <q-card-actions align="right" class="bg-white text-teal">
              <q-btn color="secondary" label="OK" @click="confirmFileDelete" />
            </q-card-actions>
          </q-card>

        </div>
      </q-dialog>
    </section>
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

import { onMounted, ref, watch } from 'vue';
import { api } from 'boot/axios'

import { useI18n } from 'vue-i18n'


import {
  TExplorerCodeFile,
  ECodeBlockLabels,
} from './../types/CustomTypes'
import { v4 as uuidv4 } from 'uuid';
import { useKeyBoardHandlerStore } from 'src/stores/keyboard-handler-store';
import { useRouter } from 'vue-router';

const router = useRouter()

const { t } = useI18n()
const fileExplorerData = ref<TExplorerCodeFile[]>([]);
const showCreateFile = ref<boolean>(false);
const showDeleteFile = ref<boolean>(false);
const inputFileName = ref<string>('file00' + (fileExplorerData.value.length + 1));

const keyBoardHandlerStore = useKeyBoardHandlerStore();

//const defaultFileName = computed(() => 'file00' + (fileExplorerData.value.length + 1))

let focusedIndex = 0;

const handleCreateFile = () => {
  console.log('create')
  showCreateFile.value = true
}

const confirmFileDelete = () => {
  console.log('delete ' + fileExplorerData.value[focusedIndex].id)
  api.delete('/api/codefile/' + fileExplorerData.value[focusedIndex].id)
    .then((response) => {
      //fileExplorerData.value = response.data.codefiles

      console.log(response.data)
      loadCodeFiles()



    })
    .catch(() => {
      console.log('error')
    })


  showDeleteFile.value = false
}

const confirmFileCreation = () => {
  console.log('created')
  console.log('inputFileName')
  console.log(inputFileName.value)

  const newFile = {
    'codeBlockGUID': uuidv4(),
    'codeBlockInputs': '',
    'codeBlockOutputs': [],
    'codeBlockType': -2,
    'parentCodeBlockType': -2,
    'activeCodeBlock': false,
    'codeBlockLine': -2,
    'codeBlockLabel': ECodeBlockLabels.FILE,
    'canHaveChilds': true,
    'codeBlockParams': [
      {
        'id': 1,
        'value': 'x'
      }
    ],
    'hasFocus': false,
    'codeBlockChilds': [
      {
        'codeBlockGUID': uuidv4(),
        'codeBlockInputs': '',
        'codeBlockOutputs': [],
        'codeBlockType': -1,
        'parentCodeBlockType': -2,
        'activeCodeBlock': true,
        'codeBlockLine': 0,
        'codeBlockLabel': ECodeBlockLabels.ROOT,
        'canHaveChilds': true,
        'codeBlockParams': [
          {
            'id': 1,
            'value': 'x'
          }
        ],
        'hasFocus': false,
        'codeBlockChilds': [
          {
            'codeBlockLine': 1,
            'codeBlockInputs': '',
            'codeBlockOutputs': [
              {
                outputValue: inputFileName.value,
                outputGuid: uuidv4(),
                outputActive: true
              }],

            'codeBlockGUID': uuidv4(),
            'activeCodeBlock': false,
            'codeBlockType': 3,
            'codeBlockLabel': ECodeBlockLabels.OUTPUT,
            'canHaveChilds': false,
            'codeBlockChilds': [

            ],
            'codeBlockParams': [
              {
                'id': 4,
                'label': 'Output type',
                'value': 'text',
                'paramDirection': 'input'
              },
              {
                'id': 3,
                'label': 'Variable',
                'value': inputFileName.value,
                'paramDirection': 'input'
              }
            ],
            'parentCodeBlockType': -1,
            'hasFocus': true,
            'codeBlockOutputActive': false,
          },
        ]
      }
    ]
  }


  const newFileDTO = {
    'fileContents': newFile,
    'fileCreated': (new Date()).toLocaleString(),
    'fileUUID': uuidv4(),
    'fileUpdated': (new Date()).toLocaleString(),
    'filename': inputFileName.value,
    'fileUserOwnerUUID': '6647362699347ed5680d79d1'
  }

  console.log('newFileDTO')
  console.log(newFileDTO)

  api.post('/api/codefile', newFileDTO)
    .then((response) => {
      //fileExplorerData.value = response.data.codefiles

      console.log(response.data)
      loadCodeFiles()



    })
    .catch(() => {
      console.log('error')
    })


  showCreateFile.value = false
}

const loadCodeFiles = () => {
  api.get('/api/codefile')
    .then((response) => {
      fileExplorerData.value = response.data.codefiles
      fileExplorerData.value = response.data.codefiles.map((item: {
        _id: string; fileUUID: string; filename: string; fileCreated: string; fileUpdated: string;
      }) => {
        return {
          id: item._id,
          fileUUID: item.fileUUID,
          filename: item.filename,
          fileCreated: item.fileCreated,
          fileUpdated: item.fileUpdated,
          fileFocused: false,
        }
      })
      if (fileExplorerData.value.length > 0) {
        fileExplorerData.value[0].fileFocused = false
        fileExplorerData.value[focusedIndex].fileFocused = true
      }
      console.log('fileExplorerData.value')
      console.log(fileExplorerData.value)
    })
    .catch(() => {
      console.log('error')
    })
}

onMounted(() => {
  loadCodeFiles();
});


watch(
  () => keyBoardHandlerStore.currentEvent,
  (newValue, oldValue) => {
    if (newValue.eventName != 'nullEvent') {
      if (showCreateFile.value == false) {
        if (newValue.eventName == 'ArrowDown') {

          console.log('ArrowDown Event')

          if (focusedIndex < fileExplorerData.value.length) {
            // console.log('arreglar')
            fileExplorerData.value[focusedIndex].fileFocused = false;
            focusedIndex = focusedIndex + 1;
            if (focusedIndex >= fileExplorerData.value.length) {
              focusedIndex = 0
            }
            fileExplorerData.value[focusedIndex].fileFocused = true;
          }
        }

        if (newValue.eventName == 'ArrowUp') {

          console.log('ArrowUp Event')

          if (focusedIndex >= 0) {
            // console.log('arreglar')
            fileExplorerData.value[focusedIndex].fileFocused = false;
            focusedIndex = focusedIndex - 1;
            if (focusedIndex < 0) {
              focusedIndex = fileExplorerData.value.length - 1
            }
            fileExplorerData.value[focusedIndex].fileFocused = true;
          }
        }
        if (newValue.eventName == 'Enter') {

          console.log('Enter Event')
          router.push('/codearea/' + fileExplorerData.value[focusedIndex].id)


        }
        if (newValue.eventName == 'Delete') {

          console.log('Delete Event')

          showDeleteFile.value = true

        }
      }
      if (newValue.eventName == 'Escape') {

        showCreateFile.value = false

        showDeleteFile.value = false
      }

    }
  }
)


</script>

<style>
.fileExplorerTR {
  background-color: #2077cf;
}

.fileExplorerContainer {
  width: 100%;
}

.fileExporerTable {
  width: 100%;
}

/*


.fileExplorerRowItem {}

.fileNameCol {}

.fileCreatedCol {}

.fileUpdatedCol {} */

table,
th,
td {
  border: 1px solid black;
  border-collapse: collapse;
}

.fileExplorerRowItemActive {
  background-color: blueviolet;
}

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
</style>
