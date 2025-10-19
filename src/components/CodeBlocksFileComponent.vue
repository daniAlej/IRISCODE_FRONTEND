<template>
  <div class="row">
    <div class="col-8">
      <CodeBlockComponent :codeBlockProps="workSpaceFile" />
    </div>
    <div class="col-4">
      <div class="variablesContainer">
        <div class="variablesHeader">
          <p class="variablesHeaderText">
            {{$t("CBFC_LBL_VARIABLE")}}
          </p>
        </div>
        <div class="variablesBody">
          <table>
            <tr>
              <th>{{$t("CBFC_TH_NAME")}}</th>
              <th>{{$t("CBFC_TH_TYPE")}}</th>
              <th>{{$t("CBFC_TH_VALUE")}}</th>
            </tr>
            <tr v-for="variable in workspaceStore.getVariables" :key="variable.variableId">
              <td>{{ variable.variableName }}</td>
              <td>{{ $t(variable.variableDataTypeLabel) }}</td>
              <td>{{ variable.variableValue }}</td>
            </tr>
          </table>
        </div>
        <div class="variablesFooter">
          <button>{{$t("CBFC_BTN_CLEAR")}}</button>
          <button>{{$t("CBFC_BTN_RESET")}}</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script lang='ts'>
export default {
  name: 'CodeBlocksFileComponent',
  inheritAttrs: false,
  customOptions: {}
}
</script>

<script setup lang='ts'>

//import { ref } from 'vue';
//import CodeBlockTemp from './CodeBlockTemp.vue';
import CodeBlockComponent from './CodeBlockComponent.vue';
import { TCodeBlock, ECodeBlockTypes, ECodeBlockLabels, EVariablesDataTypes, EVariablesDataTypeLabels } from './../types/CustomTypes'
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { CodeBlockMapper } from 'src/utils/CustomUtils';
import { useWorkspaceStore } from 'src/stores/workspace-store';
import { v4 as uuidv4 } from 'uuid';
//import { useI18n } from 'vue-i18n'

//const { t } = useI18n()

export interface TCodeBlockFileProps {
  fileName: string
  execute: boolean
  codeFileData: TCodeBlock
}


// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = withDefaults(defineProps<TCodeBlockFileProps>(), {
  execute: false
});



//#region data

const workspaceStore = useWorkspaceStore();


//const rootVariables = ref<TVariable[]>([]);

//TODO este es el original

// const workSpaceFile2 =
//   ref<TCodeBlock>(
//     {
//       'codeBlockGUID': '1f76083b-af27-5c95-89f9-f840bf038e5e',
//       'codeBlockInputs': '',
//       'codeBlockOutputs': '',
//       'codeBlockType': -2,
//       'parentCodeBlockType': -2,
//       'activeCodeBlock': false,
//       'codeBlockId': -2,
//       'codeBlockLine': -2,
//       'codeBlockLabel': ECodeBlockLabels.FILE,
//       'canHaveChilds': true,
//       'codeBlockParams': [
//         {
//           'id': 1,
//           'value': 'x'
//         }
//       ],
//       'hasFocus': false,
//       'codeBlockChilds': [
//         {
//           'codeBlockGUID': 'dcd950ec-500e-5950-afd7-6bcb43d52079',
//           'codeBlockInputs': '',
//           'codeBlockOutputs': '',
//           'codeBlockType': -1,
//           'parentCodeBlockType': -2,
//           'activeCodeBlock': true,
//           'codeBlockId': -1,
//           'codeBlockLine': -1,
//           'codeBlockLabel': ECodeBlockLabels.ROOT,
//           'canHaveChilds': true,
//           'codeBlockParams': [
//             {
//               'id': 1,
//               'value': 'x'
//             }
//           ],
//           'hasFocus': false,
//           'codeBlockChilds': [
//             {
//               'codeBlockId': 7771,
//               'codeBlockLine': 0,
//               'codeBlockInputs': '',
//               'codeBlockOutputs': '',
//               'codeBlockGUID': '0ff6f585-c459-4071-bf33-56d46ef4b205',
//               'activeCodeBlock': false,
//               'codeBlockType': 3,
//               'codeBlockLabel': ECodeBlockLabels.OUTPUT,
//               'canHaveChilds': false,
//               'codeBlockChilds': [

//               ],
//               'codeBlockParams': [
//                 {
//                   'id': 4,
//                   'label': 'Output type',
//                   'value': 'text',
//                   'paramDirection': 'input'
//                 },
//                 {
//                   'id': 3,
//                   'label': 'Variable',
//                   'value': 'MainFile',
//                   'paramDirection': 'input'
//                 }
//               ],
//               'parentCodeBlockType': -1,
//               'hasFocus': true,

//             },
//             {
//               'codeBlockId': 1,
//               'codeBlockLine': 0,
//               'codeBlockInputs': '',
//               'codeBlockOutputs': '',
//               'codeBlockGUID': 'f8bee919-39e9-4533-8c29-b2ee7a007312',
//               'activeCodeBlock': false,
//               'codeBlockType': 1,
//               'codeBlockLabel': ECodeBlockLabels.DECLARE,
//               'canHaveChilds': false,
//               'codeBlockChilds': [

//               ],
//               'codeBlockParams': [
//                 {
//                   'id': 3,
//                   'label': 'Nombre',
//                   'value': 'x',
//                   'paramDirection': 'input'
//                 },
//                 {
//                   'id': 4,
//                   'label': 'Tipo',
//                   'value': 'INT',
//                   'type': 'INT',
//                   'paramDirection': 'input'
//                 },
//                 {
//                   'id': 4,
//                   'label': 'Valor Inicial',
//                   'value': '5',
//                   'paramDirection': 'input'
//                 }
//               ],
//               'parentCodeBlockType': -1,
//               'hasFocus': false,

//             },
//             {
//               'codeBlockId': 1,
//               'codeBlockLine': 0,
//               'codeBlockInputs': '',
//               'codeBlockOutputs': '',
//               'codeBlockGUID': 'e064b72a-8504-49de-b158-482085bcd417',
//               'activeCodeBlock': false,
//               'codeBlockType': 1,
//               'codeBlockLabel': ECodeBlockLabels.DECLARE,
//               'canHaveChilds': false,
//               'codeBlockChilds': [

//               ],
//               'codeBlockParams': [
//                 {
//                   'id': 3,
//                   'label': 'Nombre',
//                   'value': 'y',
//                   'paramDirection': 'input'
//                 },
//                 {
//                   'id': 4,
//                   'label': 'Tipo',
//                   'value': 'INT',
//                   'type': 'INT',
//                   'paramDirection': 'input'
//                 },
//                 {
//                   'id': 4,
//                   'label': 'Valor Inicial',
//                   'value': '8',
//                   'paramDirection': 'input'
//                 }
//               ],
//               'parentCodeBlockType': -1,
//               'hasFocus': false,
//             },
//             {
//               'codeBlockId': 7771,
//               'codeBlockLine': 0,
//               'codeBlockInputs': '',
//               'codeBlockOutputs': '',
//               'codeBlockGUID': '697d79cf-2e12-482b-bb84-9176dc92909b',
//               'activeCodeBlock': false,
//               'codeBlockType': 5,
//               'codeBlockLabel': ECodeBlockLabels.IF,
//               'canHaveChilds': true,
//               'codeBlockChilds': [
//                 {
//                   'codeBlockId': 7771,
//                   'codeBlockLine': 0,
//                   'codeBlockInputs': '',
//                   'codeBlockOutputs': '',
//                   'codeBlockGUID': 'f7f51cd5-e698-587b-af91-d8ba62095890',
//                   'activeCodeBlock': false,
//                   'codeBlockType': 3,
//                   'codeBlockLabel': ECodeBlockLabels.OUTPUT,
//                   'canHaveChilds': false,
//                   'codeBlockChilds': [

//                   ],
//                   'codeBlockParams': [
//                     {
//                       'id': 4,
//                       'label': 'Output type',
//                       'value': 'text',
//                       'paramDirection': 'input'
//                     },
//                     {
//                       'id': 3,
//                       'label': 'Variable',
//                       'value': 'MainFile',
//                       'paramDirection': 'input'
//                     }
//                   ],
//                   'parentCodeBlockType': -1,
//                   'hasFocus': false,

//                 },
//               ],
//               'codeBlockParams': [
//                 {
//                   'id': 3,
//                   'label': 'Variable',
//                   'value': 'x',
//                   'paramDirection': 'input'
//                 },
//                 {
//                   'id': 4,
//                   'label': 'Operador',
//                   'value': '>',
//                   'paramDirection': 'input'
//                 },
//                 {
//                   'id': 4,
//                   'label': 'Evaluar',
//                   'value': '3',
//                   'paramDirection': 'input'
//                 }
//               ],
//               'parentCodeBlockType': -1,
//               'hasFocus': false,

//             }
//           ]
//         }
//       ]
//     }
//   )

const workSpaceFile = ref<TCodeBlock>(props.codeFileData)
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const workSpaceFile2 =
  ref<TCodeBlock>(
    {
      'codeBlockGUID': '1f76083b-af27-5c95-89f9-f840bf038e5e',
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
          'label': 'FILE_BLOCK_LABEL',
          'value': 'x'
        }
      ],
      'hasFocus': false,
      'codeBlockChilds': [
        {
          'codeBlockGUID': 'dcd950ec-500e-5950-afd7-6bcb43d52079',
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
              'label': 'ROOT_BLOCK_LABEL',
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
                  outputValue: 'MainFile',
                  outputGuid: 'a1d461fb-d1cc-5470-9cc5-76de2f3f2082',
                  outputActive: true
                }],

              'codeBlockGUID': '0ff6f585-c459-4071-bf33-56d46ef4b205',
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
                  'value': 'MainFile',
                  'paramDirection': 'input'
                }
              ],
              'parentCodeBlockType': -1,
              'hasFocus': true,
              'codeBlockOutputActive': false,
            },
            {

              'codeBlockLine': 2,
              'codeBlockInputs': '',
              'codeBlockOutputs': [],
              'codeBlockGUID': 'f8bee919-39e9-4533-8c29-b2ee7a007312',
              'activeCodeBlock': false,
              'codeBlockType': 1,
              'codeBlockLabel': ECodeBlockLabels.DECLARE,
              'canHaveChilds': false,
              'codeBlockChilds': [

              ],
              'codeBlockParams': [
                {
                  'id': 3,
                  'label': 'Nombre',
                  'value': 'x',
                  'paramDirection': 'input'
                },
                {
                  'id': 4,
                  'label': 'Tipo',
                  'value': 'INT',
                  'type': 'INT',
                  'paramDirection': 'input'
                },
                {
                  'id': 4,
                  'label': 'Valor Inicial',
                  'value': '5',
                  'paramDirection': 'input'
                }
              ],
              'parentCodeBlockType': -1,
              'hasFocus': false
            },
            {
              'codeBlockLine': 3,
              'codeBlockInputs': '',
              'codeBlockOutputs': [],
              'codeBlockGUID': 'e064b72a-8504-49de-b158-482085bcd417',
              'activeCodeBlock': false,
              'codeBlockType': 1,
              'codeBlockLabel': ECodeBlockLabels.DECLARE,
              'canHaveChilds': false,
              'codeBlockChilds': [

              ],
              'codeBlockParams': [
                {
                  'id': 3,
                  'label': 'Nombre',
                  'value': 'y',
                  'paramDirection': 'input'
                },
                {
                  'id': 4,
                  'label': 'Tipo',
                  'value': 'INT',
                  'type': 'INT',
                  'paramDirection': 'input'
                },
                {
                  'id': 4,
                  'label': 'Valor Inicial',
                  'value': '8',
                  'paramDirection': 'input'
                }
              ],
              'parentCodeBlockType': -1,
              'hasFocus': false
            },
            {
              'codeBlockLine': 4,
              'codeBlockInputs': '',
              'codeBlockOutputs': [],
              'codeBlockGUID': '697d79cf-2e12-482b-bb84-9176dc92909b',
              'activeCodeBlock': false,
              'codeBlockType': 5,
              'codeBlockLabel': ECodeBlockLabels.IF,
              'canHaveChilds': true,
              'codeBlockChilds': [
                {
                  'codeBlockLine': 5,
                  'codeBlockInputs': '',
                  'codeBlockOutputs': [],
                  'codeBlockGUID': 'f7f51cd5-e698-587b-af91-d8ba62095890',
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
                      'value': 'MainFile',
                      'paramDirection': 'input'
                    }
                  ],
                  'parentCodeBlockType': -1,
                  'hasFocus': false
                }
              ],
              'codeBlockParams': [
                {
                  'id': 3,
                  'label': 'Variable',
                  'value': 'x',
                  'paramDirection': 'input'
                },
                {
                  'id': 4,
                  'label': 'Operador',
                  'value': '>',
                  'paramDirection': 'input'
                },
                {
                  'id': 4,
                  'label': 'Evaluar',
                  'value': '3',
                  'paramDirection': 'input'
                }
              ],
              'parentCodeBlockType': -1,
              'hasFocus': false
            },
            {
              'codeBlockLine': 6,
              'codeBlockInputs': '',
              'codeBlockOutputs': [],
              'codeBlockGUID': '3d17a321-9d98-499f-baed-8cb629a0659d',
              'activeCodeBlock': false,
              'codeBlockType': 1,
              'codeBlockLabel': ECodeBlockLabels.DECLARE,
              'canHaveChilds': false,
              'codeBlockChilds': [

              ],
              'codeBlockParams': [
                {
                  'id': 3,
                  'label': 'Nombre',
                  'value': 'A3',
                  'paramDirection': 'input'
                },
                {
                  'id': 4,
                  'label': 'Tipo',
                  'value': 'INT_LABEL',
                  'type': 1,
                  'paramDirection': 'input'
                },
                {
                  'id': 4,
                  'label': 'Valor Inicial',
                  'value': '7',
                  'paramDirection': 'input'
                }
              ],
              'parentCodeBlockType': -1,
              'hasFocus': false
            },
            {
              'codeBlockLine': 7,
              'codeBlockInputs': '',
              'codeBlockOutputs': [],
              'codeBlockGUID': '9c146f78-bc8f-40ce-8a3f-8d5b0a50829f',
              'activeCodeBlock': false,
              'codeBlockType': 1,
              'codeBlockLabel': ECodeBlockLabels.DECLARE,
              'canHaveChilds': false,
              'codeBlockChilds': [

              ],
              'codeBlockParams': [
                {
                  'id': 3,
                  'label': 'Nombre',
                  'value': 'B4',
                  'paramDirection': 'input'
                },
                {
                  'id': 4,
                  'label': 'Tipo',
                  'value': 'INT_LABEL',
                  'type': 1,
                  'paramDirection': 'input'
                },
                {
                  'id': 4,
                  'label': 'Valor Inicial',
                  'value': '5',
                  'paramDirection': 'input'
                }
              ],
              'parentCodeBlockType': -1,
              'hasFocus': false,

            },
            {
              'codeBlockLine': 8,
              'codeBlockInputs': '',
              'codeBlockOutputs': [],
              'codeBlockGUID': '0ce1b8d9-55cd-4fe1-a678-fae78f747c41',
              'activeCodeBlock': false,
              'codeBlockType': 10,
              'codeBlockLabel': ECodeBlockLabels.WHILE,
              'canHaveChilds': true,
              'codeBlockChilds': [
                {
                  'codeBlockLine': 9,
                  'codeBlockInputs': '',
                  'codeBlockOutputs': [],
                  'codeBlockGUID': '8450ff26-d9e4-4993-928d-1482f25a39d9',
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
                      'value': 'B4',
                      'paramDirection': 'input'
                    }
                  ],
                  'parentCodeBlockType': -1,
                  'hasFocus': false,
                },
                {
                  'codeBlockLine': 10,
                  'codeBlockInputs': '',
                  'codeBlockOutputs': [],
                  'codeBlockGUID': '69d478fa-b639-4498-af60-9c4d74a511bb',
                  'activeCodeBlock': false,
                  'codeBlockType': 4,
                  'codeBlockLabel': ECodeBlockLabels.OPERATE,
                  'canHaveChilds': false,
                  'codeBlockChilds': [

                  ],
                  'codeBlockParams': [
                    {
                      'id': 1,
                      'label': 'Variable',
                      'value': 'B4',
                      'paramDirection': 'input'
                    },
                    {
                      'id': 2,
                      'label': 'Operador',
                      'value': 'B4',
                      'paramDirection': 'input'
                    },
                    {
                      'id': 3,
                      'label': 'Evaluar',
                      'value': '+',
                      'paramDirection': 'input'
                    },
                    {
                      'id': 4,
                      'label': 'Evaluar',
                      'value': '1',
                      'paramDirection': 'input'
                    }
                  ],
                  'parentCodeBlockType': -1,
                  'hasFocus': false,

                }
              ],
              'codeBlockParams': [
                {
                  'id': 3,
                  'label': 'Variable',
                  'value': 'B4',
                  'paramDirection': 'input'
                },
                {
                  'id': 4,
                  'label': 'Operador',
                  'value': '<=',
                  'paramDirection': 'input'
                },
                {
                  'id': 4,
                  'label': 'Evaluar',
                  'value': 'A3',
                  'paramDirection': 'input'
                }
              ],
              'parentCodeBlockType': -1,
              'hasFocus': false,

            }
          ]
        }
      ]
    }
  )

//const wsUrl = 'ws://localhost:8000/api/code/communicate/' + uuidv4(); //final
const wsUrl = 'ws://localhost:8000/api/code/communicate/' + 'id1';
const reconnectInterval = 5000; // Intervalo de reconexión en milisegundos (5 segundos)
let reconnectAttempts = 0; // Contador de intentos de reconexión

const ws = ref<WebSocket | null>(null);

//const nombreArchivo = ref('Archivo 1')

//#endregion data


//#region watchers
watch(
  () => props.execute,
  (newValue, oldValue) => {
    if (newValue == true) {
      // console.log('nuevo foco')
      // console.log('Yo tengo el foco ' + props.codeBlockProps.codeBlockId)
      // console.log('focusedBlockRef.value ' + focusedBlockRef.value)

      //console.log(JSON.stringify(workSpaceFile.value))
      ejecutarConvertir();

    }
  }
)


watch(
  () => workSpaceFile.value,
  (newValue, oldValue) => {

    // linearize array
    workspaceStore.currentFile = workSpaceFile.value
    linearizeRecursive(workspaceStore.currentFile.codeBlockChilds[0], 0)
    workspaceStore.createCodeBlockEvent = false;
    loadWorkspaceFileVariables();
  },
  { deep: true }
)

// watch(
//   () => workspaceStore.createCodeBlockEvent,
//   (newValue, oldValue) => {
//     if (newValue == true) {
//       // linearize array
//       workspaceStore.currentFile = workSpaceFile.value
//       linearizeRecursive(workspaceStore.currentFile.codeBlockChilds[0], 0)
//       workspaceStore.createCodeBlockEvent = false;
//     }
//   },
//   {deep:true}
// )




//#endregion watchers



//#region methods

// const linearizeFile = () => {
//   let lineNumber = 1;

// }

const linearizeRecursive = (codeBlock: TCodeBlock, currentLine: number): number => {
  console.log('codeBlock GUID', currentLine)
  console.log(codeBlock.codeBlockGUID)
  codeBlock.codeBlockLine = currentLine
  let returnedLine = currentLine + 1
  if (codeBlock.canHaveChilds) {
    codeBlock.codeBlockChilds.forEach((codeBlockItem) => {
      returnedLine = linearizeRecursive(codeBlockItem, returnedLine)
    })
  }
  console.log('returning ' + returnedLine)
  return returnedLine;
}

const handleReconnect = () => {
  if (reconnectAttempts < 5) { // Limitar el número de intentos de reconexión
    reconnectAttempts++;
    console.log(`Reintentando conexión en ${reconnectInterval / 1000} segundos... (Intento ${reconnectAttempts})`);
    setTimeout(connectWebSocket, reconnectInterval);
  } else {
    console.error('No se pudo reconectar después de varios intentos');
  }
};


const connectWebSocket = () => {
  ws.value = new WebSocket(wsUrl);

  // Manejar eventos del WebSocket si es necesario
  ws.value.onopen = () => {
    console.log('Conexión establecida');
    reconnectAttempts = 0; // Resetear el contador de intentos
  };

  ws.value.onclose = () => {
    console.log('Conexión cerrada');
    handleReconnect(); // Intentar reconectar
  };

  ws.value.onerror = (error) => {
    console.error('Error en la conexión:', error);
  };

  ws.value.onmessage = async (event) => {
    console.log('Mensaje recibido:', event.data); // Imprimir el mensaje recibido
    // Puedes hacer cualquier otra cosa con el mensaje recibido aquí

    interface TDataMessage {
      variables_serializables: string
      salida_stdout: string
    }

    const jsonEventData = JSON.parse(event.data)
    console.log('jsonEventData')
    console.log(jsonEventData)

    console.log('jsonEventData.result.variables_serializables')
    console.log(jsonEventData.variables_serializables)
    console.log('jsonEventData.result.salida_stdout')
    console.log(jsonEventData.salida_stdout)

    await processResults(workSpaceFile.value, jsonEventData.salida_stdout)

    console.log(workSpaceFile.value)

  };

};

const processResults = async (inputCodeBlock: TCodeBlock, salida_stdout: string[]) => {
  // salida_stdout.forEach(stdout_line => {
  //   const lineGUID=stdout_line.
  // });

  const codeBlockOutputss = salida_stdout.filter(stdout_line => {
    const uuidv4Pattern = /[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}/i;

    const lineGUIDMatches = stdout_line.match(uuidv4Pattern)

    if (lineGUIDMatches && lineGUIDMatches.length > 0) {
      console.log('lineGUIDMatches')
      console.log(lineGUIDMatches[0])
      console.log('rest')
      console.log(stdout_line.substring(lineGUIDMatches[0].length + 1))

      if (lineGUIDMatches[0] == inputCodeBlock.codeBlockGUID) {
        return true
      }
    }

  })

  console.log('codeBlockOutputss')
  console.log(codeBlockOutputss)


  const noGuidOutputs = codeBlockOutputss.map((element) => {
    return element.replaceAll(inputCodeBlock.codeBlockGUID + ' ', '')
  })


  console.log('noGuidOutputs')
  console.log(noGuidOutputs)

  const noGuidOutputsObjects = noGuidOutputs.map((item) => {
    return {
      outputValue: item,
      outputGuid: uuidv4(),
      outputActive: false
    }
  }
  )

  inputCodeBlock.codeBlockOutputs = noGuidOutputsObjects



  //inputCodeBlock.codeBlockOutputs = inputCodeBlock.codeBlockOutputs.replaceAll(inputCodeBlock.codeBlockGUID + ' ', '')

  if (inputCodeBlock.canHaveChilds && inputCodeBlock.codeBlockChilds.length > 0) {
    inputCodeBlock.codeBlockChilds.forEach(child => processResults(child, salida_stdout))
  }

}

const ejecutarConvertir = () => {
  //let stringPython2 = convertirArbolObjeto(blocksArray.value, '')

  //TODO: se comenta para agregar el root Component, arreglar
  //console.error(JSON.stringify(workSpaceFile.value.codeBlockChilds[0].codeBlockChilds))
  let stringPython2 = convertirArbolObjeto(workSpaceFile.value.codeBlockChilds[0].codeBlockChilds, '')
  console.log('stringPython2')
  console.log(stringPython2)

  if (ws.value) {
    const datos = { code: stringPython2 }; // Datos que deseas enviar
    ws.value.send(stringPython2); // Enviar los datos como una cadena JSON

  } else {
    console.error('No hay conexión WebSocket disponible');
  }

  emit('executeEndEvent');
}


const convertirArbolObjeto = (entradaArray: TCodeBlock[], tabs: string) => {
  let stringPython = '';
  // console.warn('JSON.stringify(entradaArray)')
  // console.warn(JSON.stringify(entradaArray))
  entradaArray.forEach(element => {

    //console.log(element)
    let valorLinea = tabs + '#' + element.codeBlockGUID + '\n'  // FIXME: este es el id del comentario
    // if (element.codeBlockType == ECodeBlockTypes.IF) {
    //   valorLinea = 'if ' + element.codeBlockParams['i1'] + ' ' + element.codeBlockParams['i2'] + ' ' + element.codeBlockParams['i3'] + ':'
    // }
    // if (element.codeBlockType == ECodeBlockTypes.OUTPUT) {
    //   valorLinea = 'print(' + element.codeBlockParams['i1'] + ')'
    // }
    // if (element.codeBlockType == ECodeBlockTypes.INPUT) {
    //   valorLinea = 'input(' + element.codeBlockParams['i1'] + ')'
    // }
    // if (element.codeBlockType == ECodeBlockTypes.DECLARE) {
    //   valorLinea = element.codeBlockParams['i1'] + '=' + element.codeBlockParams['i2']
    // }
    // if (element.codeBlockType == ECodeBlockTypes.WHILE) {
    //   valorLinea = 'while ' + element.codeBlockParams['i1'] + ' ' + element.codeBlockParams['i2'] + ' ' + element.codeBlockParams['i3'] + ':'
    // }
    // if (element.codeBlockType == 'FOR') {
    //   valorLinea = 'for ' + element.codeBlockParams['i1'] + '=' + element.codeBlockParams['i2'] + ';' + element.codeBlockParams['i1'] + element.codeBlockParams['i3'] + element.codeBlockParams['i4'] + ';' + element.codeBlockParams['i1'] + '+=' + element.codeBlockParams['i5'] + ':'
    // }

    //valorLinea = JSON.stringify(element.codeBlockParams) //TODO: este es el valor de los params correctos



    valorLinea = valorLinea + tabs + CodeBlockMapper(element);

    stringPython = stringPython + valorLinea + '\n';
    let salidaHijos = ''

    if (element.codeBlockChilds.length > 0) {
      // console.log('Hijos')
      // console.log(element.codeBlockChilds)

      salidaHijos = convertirArbolObjeto(element.codeBlockChilds, tabs + '\t')

    }

    stringPython = stringPython + salidaHijos

  });

  return stringPython;

}



const loadWorkspaceFileVariables = () => {
  console.log('Loading vars')
  // console.log('workSpaceFile.value')
  // console.log(workSpaceFile.value)
  workspaceStore.clearVariables(2)
  loadCodeBlockVariableRecursive(workSpaceFile.value)

}

const loadCodeBlockVariableRecursive = (inputCodeBlock: TCodeBlock) => {
  if (inputCodeBlock.codeBlockType == ECodeBlockTypes.DECLARE) {
    workspaceStore.pushVariable(
      {
        variableGuid: inputCodeBlock.codeBlockGUID,
        variableId: workspaceStore.currentFileVariables.length + 1,
        variableDeclarationLine: inputCodeBlock.codeBlockLine,
        variableName: inputCodeBlock.codeBlockParams[0].value ? inputCodeBlock.codeBlockParams[0].value.toString() : '',
        variableDataType: inputCodeBlock.codeBlockParams[1].type as EVariablesDataTypes,
        variableDataTypeLabel: inputCodeBlock.codeBlockParams[1].value as EVariablesDataTypeLabels,
        variableValue: inputCodeBlock.codeBlockParams[2].value,
        variableUpdated: false
      }
    )
  }
  inputCodeBlock.codeBlockChilds.forEach(element => {
    loadCodeBlockVariableRecursive(element)
  });
}

//#endregion methods


//#region Lifecycle Hooks
// Conectar al WebSocket cuando el componente se monta
onMounted(() => {
  connectWebSocket();
  loadWorkspaceFileVariables();
});

// Desconectar del WebSocket cuando el componente se desmonta
onUnmounted(() => {
  if (ws.value) {
    ws.value.close();
  }


  // if (workSpaceFile.value && workSpaceFile.value.codeBlockChilds[0] && workSpaceFile.value.codeBlockChilds[0].codeBlockChilds[0]) {

  // }
});

//#endregion Lifecycle Hooks


//#region emits
const emit = defineEmits<{
  (e: 'executeEndEvent'): void
  //(e: 'codeBlockCreated', codeBlockData: TCodeBlock): void
  //(e: 'codeBlockCancel', codeBlock: string): void
}>()

//#endregion emits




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
/* .codeContainer {
  border: 1px solid black;
  padding: 1em;
} */
.variablesContainer {
  display: flex;
  background-color: darkmagenta;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.variablesHeader {

  display: flex;
  flex-direction: column;
  background-color: darkslateblue;
  padding: 5px;
  width: 100%;
  align-items: center;
}

.variablesBody {
  display: flex;
  flex-direction: column;
  background-color: indianred;
  width: 100%;
}

.variablesFooter {
  display: flex;
  flex-direction: row;
  background-color: yellowgreen;
  justify-content: space-around;
  width: 100%;
}

.variablesHeaderText {
  font-size: 18px;
  color: white;

}
</style>
