<template>
  <!-- <div class="blockItem" v-if="codeBlockModelValue.codeBlockType" @keydown="(event) => handleKeys(event)"> -->
  <div class="blockItem" v-if="codeBlockModelValue.codeBlockType">
    <div :class="{
      // 'blockContainer': codeBlockModelValue.codeBlockType != ECodeBlockTypes.ROOT && codeBlockModelValue.codeBlockType != ECodeBlockTypes.FILE,
      'blockContainer': codeBlockModelValue.codeBlockType != ECodeBlockTypes.FILE,
      'blockIsActive': codeBlockModelValue.activeCodeBlock,
      'blockIsFocused': codeBlockModelValue.hasFocus,
    }" tabindex="0">
      <div class="blockProperties"
        v-if="codeBlockModelValue.codeBlockType != ECodeBlockTypes.ROOT && codeBlockModelValue.codeBlockType != ECodeBlockTypes.FILE">
        <div class="blockTitle">
          <p>{{$t('CBC_LBL_LABEL')}}: {{ $t(codeBlockModelValue.codeBlockLabel) }}</p>
          <!-- <p>GUID: {{ codeBlockModelValue.codeBlockGUID }}</p> -->

          <p>{{$t("CBC_LBL_LINE")}} {{ codeBlockModelValue.codeBlockLine }}</p>

          <!-- <button style="height: 2em;" @click="codeBlockModelValue.codeBlockChilds?.pop()">Delete</button> -->
        </div>
        <div class="blockHeader">
            <button @click="handleClick" ref="focusedBlockRef">{{ $t("CBC_BTN_RUN") }}</button>
        </div>
        <div class="blockBody" v-if="codeBlockModelValue.codeBlockParams">
          <div class="parametroContainer" v-for="(codeBlockParam, index) in codeBlockModelValue.codeBlockParams"
            :key="index">
            <div class="parametro">
              <label for="">{{ codeBlockParam.labelHasTranslation ? $t(codeBlockParam.label) : codeBlockParam.label
                }}</label>
              <!-- <div v-if="codeBlockParam.type && typeof (codeBlockParam.type) == typeof (EVariablesDataTypes)">
                <div>{{ codeBlockParam.valueHasTranslation ? $t(codeBlockParam.value ? codeBlockParam.value.toString() : "")
                  : codeBlockParam.value }}</div>
              </div> -->
              <input type="text" style="margin-right: 10px;" v-model="codeBlockParam.value">
            </div>
          </div>
        </div>
        <div class="blockFooter">
          <div class="salidaContainer">
            <div class="salida">
              <label for="">{{$t("CBC_LBL_OUTPUT")}}</label>
              <div class="salidaBox" v-if="codeBlockModelValue.codeBlockOutputs.length > 0">
                <div class="codeBlockOutputsContainer">
                  <div class="outputItem" :class="{
                    // 'blockContainer': codeBlockModelValue.codeBlockType != ECodeBlockTypes.ROOT && codeBlockModelValue.codeBlockType != ECodeBlockTypes.FILE,
                    'outputItem': true,
                    'activeOutputItem': codeBlockOutputsItem.outputActive && codeBlockModelValue.codeBlockOutputActive
                  }" v-for="(codeBlockOutputsItem, index) in codeBlockModelValue.codeBlockOutputs" :key="index">
                    {{ codeBlockOutputsItem.outputValue }}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- <div class="blockChildrenContainer" v-if="codeBlockModelValue.canHaveChilds"> -->
      <div :class="{
        'blockChildrenContainer': codeBlockModelValue.codeBlockType != ECodeBlockTypes.ROOT && codeBlockModelValue.codeBlockType != ECodeBlockTypes.FILE
      }" v-if="codeBlockModelValue.canHaveChilds">
        <div v-if="codeBlockModelValue.codeBlockChilds && codeBlockModelValue.codeBlockChilds.length > 0">
          <div class="blockChildrenList" v-for="(bloqueItem, index) in codeBlockModelValue.codeBlockChilds"
            :key="index">
            <CodeBlockComponent :codeBlockProps="bloqueItem"
              @emitUpdateEvent="(value: TCodeBlock) => handleEmitUpdateCodeBlock(value)"
              @emitTabShiftEvent="() => handleEmitTabShiftEvent()" />
          </div>
        </div>
      </div>
    </div>
    <div class="dialogsContainer">
      <!-- <section class="createDeclareBlockDialog">
        <q-dialog v-model="showCreateCodeBlockDialog" persistent full-width full-height>
          <CreateCodeBlockComponent :type="ECodeBlockTypes.IF" :inputCodeBlock="newCreatedCodeBlock"
            @codeBlockOk="(codeBlockString) => handleCodeBlockOk(codeBlockString)"
            @codeBlockCreated="(codeBlockData) => handleCodeBlockCreated(codeBlockData)" />
        </q-dialog>
      </section> -->
      <section class="createDeclareCodeBlockDialog">
        <q-dialog v-model="showCreateDeclareCodeBlockDialog" persistent full-width full-height>
          <CreateDeclareCodeBlockComponent :parentCodeBlockType="codeBlockModelValue.codeBlockType"
            :line-number="nextLineForDialog" 
            @codeBlockCreated="(codeBlockData) => handleCodeBlockCreated(codeBlockData)"
            @cancelBlockCreation="handleCancel" />
        </q-dialog>
      </section>
      <section class="createDeclareCodeBlockDialog">
        <q-dialog v-model="showCreateIfCodeBlockDialog" persistent full-width full-height>
          <CreateIfCodeBlockComponent :parentCodeBlockType="codeBlockModelValue.codeBlockType"
            :line-number="nextLineForDialog" 
            @codeBlockCreated="(codeBlockData) => handleCodeBlockCreated(codeBlockData)"
            @cancelBlockCreation="handleCancel" />
        </q-dialog>
      </section>
      <section class="createDeclareCodeBlockDialog">
        <q-dialog v-model="showCreateOutputCodeBlockDialog" persistent full-width full-height>
          <CreateOutputCodeBlockComponent :parentCodeBlockType="codeBlockModelValue.codeBlockType"
            :line-number="nextLineForDialog" 
            @codeBlockCreated="(codeBlockData) => handleCodeBlockCreated(codeBlockData)" 
            @cancelBlockCreation="handleCancel"/>
        </q-dialog>
      </section>
      <section class="createDeclareCodeBlockDialog">
        <q-dialog v-model="showCreateOperateCodeBlockDialog" persistent full-width full-height>
          <CreateOperateCodeBlockComponent :parentCodeBlockType="codeBlockModelValue.codeBlockType"
            :line-number="nextLineForDialog"
            @codeBlockCreated="(codeBlockData) => handleCodeBlockCreated(codeBlockData)"
            @cancelBlockCreation="handleCancel" />
        </q-dialog>
      </section>
      <section class="createDeclareCodeBlockDialog">
        <q-dialog v-model="showCreateElseCodeBlockDialog" persistent full-width full-height>
          <CreateElseCodeBlockComponent :parentCodeBlockType="codeBlockModelValue.codeBlockType"
            :line-number="nextLineForDialog"
            @codeBlockCreated="(codeBlockData) => handleCodeBlockCreated(codeBlockData)"
            @cancelBlockCreation="handleCancel" />
        </q-dialog>
      </section>
      <section class="createDeclareCodeBlockDialog">
        <q-dialog v-model="showCreateForCodeBlockDialog" persistent full-width full-height>
          <CreateForCodeBlockComponent :parentCodeBlockType="codeBlockModelValue.codeBlockType"
            :line-number="nextLineForDialog"
            @codeBlockCreated="(codeBlockData) => handleCodeBlockCreated(codeBlockData)"
            @cancelBlockCreation="handleCancel" />
        </q-dialog>
      </section>
      <section class="createDeclareCodeBlockDialog">
        <q-dialog v-model="showCreateWhileCodeBlockDialog" persistent full-width full-height>
          <CreateWhileCodeBlockComponent :parentCodeBlockType="codeBlockModelValue.codeBlockType"
            :line-number="nextLineForDialog"
            @codeBlockCreated="(codeBlockData) => handleCodeBlockCreated(codeBlockData)"
            @cancelBlockCreation="handleCancel" />
        </q-dialog>
      </section>
      <section class="confirmDeleteDialog">
        <q-dialog v-model="showConfirmDeleteCodeBlockDialog"
          persistent
          @show="onConfirmDialogShow"
          @hide="onConfirmDialogHide"
        >
        <div ref="confirmDialogContainer">
          <q-card
            role="alertdialog"
            aria-labelledby="confirmDelTitle"
            aria-describedby="confirmDelDesc"
            @keydown="onConfirmDialogKeydown">
            <q-card-section>
              <div class="text-h6" id="confirmDelTitle">{{ $t('CBC_DEL_TITLE') }}</div>
              <p id="confirmDelDesc" aria-live="assertive">{{ $t('CBC_DEL_QUESTION') }}</p>
            </q-card-section>
            <q-card-actions align="right">
              <q-btn
                color="negative"
                :label="$t('CBC_DEL_ACCEPT')"
                ref="confirmDeleteOkRef"
                @focus="onDialogButtonFocus('ok')"
                @click="confirmDelete"
              />
              <q-btn
                flat
                :label="$t('CBC_DEL_CANCEL')"
                ref="confirmDeleteCancelRef"
                @focus="onDialogButtonFocus('cancel')"
                @click="cancelDelete"
              />
            </q-card-actions>
          </q-card>
        </div>
        </q-dialog>
      </section>

    </div>
  </div>
</template>

<script setup lang="ts">

//#region imports
import { TCodeBlock, ECodeBlockTypes, EVariablesDataTypes, EVariablesDataTypeLabels, } from './../types/CustomTypes'
import { useKeyBoardHandlerStore } from './../stores/keyboard-handler-store'
import { nextTick, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
//import CreateCodeBlockComponent from './CreateCodeBlockComponent.vue'

import CreateDeclareCodeBlockComponent from './CreateDeclareCodeBlockComponent.vue'
import CreateIfCodeBlockComponent from './CreateIfCodeBlockComponent.vue'
import CreateOutputCodeBlockComponent from './CreateOutputCodeBlockComponent.vue'
import CreateOperateCodeBlockComponent from './CreateOperateCodeBlockComponent.vue'
import CreateElseCodeBlockComponent from './CreateElseCodeBlockComponent.vue'
import CreateForCodeBlockComponent from './CreateForCodeBlockComponent.vue'
import CreateWhileCodeBlockComponent from './CreateWhileCodeBlockComponent.vue'

//#endregion imports

//TODO: Hacer un emit recursivo hacia todos los padres que identifique el eliminar y en el padre realizar el cambio del json
//posiblemente tambien en el padre del mismo nodo que pide delete

//#region props

export interface TCodeBlockProps {
  codeBlockProps: TCodeBlock
}

const props = withDefaults(defineProps<TCodeBlockProps>(), {

});

//#endregion props

//#region Computed
const codeBlockModelValue = computed(() => props.codeBlockProps)
//#endregion Computed


//#region emits
const emit = defineEmits<{
  (e: 'update:codeBlock', codeBlockString: TCodeBlock): void
  (e: 'emitUpdateEvent', codeBlockString: TCodeBlock): void
  (e: 'emitTabShiftEvent'): void
  (e: 'emitAddCodeBlock'): void
  (e: 'emitCodeBlockCreated'): void
  (e: 'emitDeleteCodeBlock'): void
  (e: 'emitCodeBlockDeleted'): void
  //(e: 'codeBlockCreated', codeBlockData: TCodeBlock): void
  //(e: 'codeBlockCancel', codeBlock: string): void
}>()

//#endregion emits


//#region Data
const { t } = useI18n()
const workspaceStore = useWorkspaceStore();

const focusedBlockRef = ref(<HTMLElement>(document.createElement('div')));

//const showCreateCodeBlockDialog = ref<boolean>(false);

const showCreateDeclareCodeBlockDialog = ref<boolean>(false);
const showCreateIfCodeBlockDialog = ref<boolean>(false);
const showCreateOutputCodeBlockDialog = ref<boolean>(false);
const showCreateOperateCodeBlockDialog = ref<boolean>(false);
const showCreateElseCodeBlockDialog = ref<boolean>(false);
const showCreateForCodeBlockDialog = ref<boolean>(false);
const showCreateWhileCodeBlockDialog = ref<boolean>(false);

// NEW: estado del diálogo y referencias
const showConfirmDeleteCodeBlockDialog = ref<boolean>(false)
const confirmDeleteOkRef = ref<HTMLElement | null>(null)
const confirmDeleteCancelRef = ref<HTMLElement | null>(null)
const pendingDeleteGuid = ref<string | null>(null)
const pendingDeleteIndex = ref<number>(-1)
const confirmDialogContainer = ref<HTMLElement | null>(null)
let focusables: HTMLElement[] = []
// Para no interrumpir la pregunta con el announce de los botones
const allowFocusSpeak = ref(false)

const createdLine = ref<number | null>(null)
const nextLineForDialog = ref(1)


const showDialog = ref<boolean>(false);


let focusedIndex = 0;

const keyBoardHandlerStore = useKeyBoardHandlerStore();
const webSpeechApiStore = useWebSpeechApiStore();

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const focusedOutputItem = ref<number>(-1);


// eslint-disable-next-line @typescript-eslint/no-unused-vars
const playOutput = ref<boolean>(false);

//#endregion Data


//#region methods

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const codeBlockCreatedEmitter = () => {
  emit('emitCodeBlockCreated');
}
const handleCancel =  () => {
  //webSpeechApiStore.speak('holas como estas daniel')
  console.log('handleCancel ejecutado - Cerrando diálogo');
  showCreateDeclareCodeBlockDialog.value = false
  showCreateOutputCodeBlockDialog.value = false
  showCreateIfCodeBlockDialog.value = false
  showCreateOperateCodeBlockDialog.value = false
  showCreateElseCodeBlockDialog.value = false
  showCreateForCodeBlockDialog.value = false
  showCreateWhileCodeBlockDialog.value = false
}

const handleClick = () => {
  codeBlockModelValue.value.codeBlockChilds[3].hasFocus = true;
  codeBlockModelValue.value.codeBlockChilds[3].activeCodeBlock = true;
}

const emitSender = (newCodeBlock: TCodeBlock) => {

  //TODO: Begin aqui se revisa los parametros de entrada y de salida del emit
  // console.log('+++++++++++++++++++++++++++++++');
  // console.log('props.codeBlockProps.codeBlockId');
  // console.log(props.codeBlockProps.codeBlockId);
  // console.log('se tiene')
  // console.log({ ...codeBlockModelValue.value })

  // console.log('se envia')
  // console.log({ ...codeBlockModelValue.value, codeBlockId: 123777 })
  //TODO: End aqui se revisa los parametros de entrada y de salida del emit

  emit('emitUpdateEvent', newCodeBlock);
}

const handleEmitTabShiftEvent = () => {
  console.log('handleEmitTabShiftEvent ok');
  codeBlockModelValue.value.activeCodeBlock = true;
  codeBlockModelValue.value.codeBlockChilds.forEach(child => child.activeCodeBlock = false);
  codeBlockModelValue.value.codeBlockChilds[focusedIndex].hasFocus = true;
}
const handleEmitUpdateCodeBlock = (updatedCodeBlock: TCodeBlock) => {
  //TODO: Begin aqui se revisa los parametros de entrada y de salida del emit
  // console.log('idRecieved');
  // console.log(idRecieved);

  // console.log('handleEmitUpdateCodeBlock props.codeBlockProps.codeBlockId');
  // console.log(props.codeBlockProps.codeBlockId);
  // console.log('handleEmitUpdateCodeBlock se tiene')
  // console.log({ ...codeBlockModelValue.value })
  // console.log('handleEmitUpdateCodeBlock se recibe')
  // console.log({ ...updatedCodeBlock })

  // //codeBlockModelValue.value.codeBlockId = updatedCodeBlock.codeBlockId;
  // console.log('codeBlockModelValue.value.codeBlockChilds')
  // console.log(codeBlockModelValue.value.codeBlockChilds)
  //TODO: Begin aqui se revisa los parametros de entrada y de salida del emit

  const modifiedCodeblockIndex = codeBlockModelValue.value.codeBlockChilds.findIndex(codeBlock => codeBlock.codeBlockGUID == updatedCodeBlock.codeBlockGUID)
  codeBlockModelValue.value.codeBlockChilds[modifiedCodeblockIndex] = { ...updatedCodeBlock };
  // if (modifiedCodeblockIndex > 0 && modifiedCodeblockIndex < codeBlockModelValue.value.codeBlockChilds.length) {

  // }

  //?????????????????????????????????

  //?????????????????????????????????

  //TODO: Begin aqui se revisa los parametros de entrada y de salida del emit
  // console.log('modifiedCodeblockIndex')
  // console.log(modifiedCodeblockIndex)

  // console.log('codeBlockModelValue.value.codeBlockChilds[modifiedCodeblockIndex]')
  // console.log(codeBlockModelValue.value.codeBlockChilds[modifiedCodeblockIndex])
  //TODO: Begin aqui se revisa los parametros de entrada y de salida del emit

}


const handleCodeBlockCreated = (createdCodeBlock: TCodeBlock) => {
  console.log('handleCodeBlockCreated')
  if (codeBlockModelValue.value.codeBlockChilds.length == 0) {
    createdCodeBlock.hasFocus = false
  }

  const focusedCodeBlockIndex = codeBlockModelValue.value.codeBlockChilds.findIndex(codeBlockItem => codeBlockItem.hasFocus == true)

  codeBlockModelValue.value.codeBlockChilds.splice(focusedCodeBlockIndex + 1, 0, createdCodeBlock)

  //codeBlockModelValue.value.codeBlockChilds.push(createdCodeBlock)

  if (createdCodeBlock.codeBlockType === ECodeBlockTypes.DECLARE) {
    workspaceStore.pushVariable(
      {
        variableGuid: uuidv4(),
        variableId: workspaceStore.currentFileVariables.length + 1,
        variableDeclarationLine: 1,
        variableName: createdCodeBlock.codeBlockParams[0].value ? createdCodeBlock.codeBlockParams[0].value.toString() : '',
        variableDataType: createdCodeBlock.codeBlockParams[1].type as EVariablesDataTypes,
        variableDataTypeLabel: createdCodeBlock.codeBlockParams[1].value as EVariablesDataTypeLabels,
        variableValue: createdCodeBlock.codeBlockParams[2].value,
        variableUpdated: false
      }
    )
  }



  //Aqui se ocultan los dialogs y se genera el nuevo objeto

  setShowDialogsFalse()

  workspaceStore.createCodeBlockEvent = true;
  nextTick(() => {
    // Usa la línea que YA tenga el bloque creado
    createdLine.value = createdCodeBlock.codeBlockLine ?? null
  })
  //TODO: aqui se debe mandar por emit a actualizar al padre, no usar codeBlockModelValue.value. eso seria mutar prop
}

const setShowDialogsFalse = () => {
  //showCreateDeclareCodeBlockDialog.value = false
  /*
  if(showCreateDeclareCodeBlockDialog.value){
    showCreateDeclareCodeBlockDialog.value = false
    webSpeechApiStore.speak('Bloque declar cerrado con exito')
  }
    */
  //showCreateIfCodeBlockDialog.value = false
  //showCreateOutputCodeBlockDialog.value = false
  //showCreateOperateCodeBlockDialog.value = false
  //showCreateElseCodeBlockDialog.value = false
  //showCreateWhileCodeBlockDialog.value = false
  //showCreateForCodeBlockDialog.value = false


  showDialog.value = false
}

// NEW: abrir diálogo con voz y foco seguro
const openConfirmDeleteDialog = () => {
  const auxDeleteModelValue = codeBlockModelValue.value
  if (auxDeleteModelValue.codeBlockChilds[focusedIndex] && auxDeleteModelValue.activeCodeBlock) {
    pendingDeleteGuid.value = auxDeleteModelValue.codeBlockChilds[focusedIndex].codeBlockGUID
    pendingDeleteIndex.value = focusedIndex
    showConfirmDeleteCodeBlockDialog.value = true
    showDialog.value = true
    nextTick(() => {
      webSpeechApiStore.cancel()
      webSpeechApiStore.speak(t('CBC_DEL_SPK_QUESTION')) // “¿Está seguro de eliminar este bloque?”
      confirmDeleteOkRef.value?.focus()
    })
  }
}

// NEW: confirmar eliminación con realimentación y manejo de foco
const confirmDelete = () => {
  const auxDeleteModelValue = { ...codeBlockModelValue.value }
  const idx = auxDeleteModelValue.codeBlockChilds.findIndex(cb => cb.codeBlockGUID === pendingDeleteGuid.value)

  if (idx !== -1) {
    auxDeleteModelValue.codeBlockChilds.splice(idx, 1)

    // reasignar foco al siguiente o al previo
    const newIndex = Math.min(idx, auxDeleteModelValue.codeBlockChilds.length - 1)
    auxDeleteModelValue.codeBlockChilds.forEach(c => (c.hasFocus = false))
    if (newIndex >= 0) {
      focusedIndex = newIndex
      auxDeleteModelValue.codeBlockChilds[newIndex].hasFocus = true
    } else {
      focusedIndex = 0
    }

    emitSender(auxDeleteModelValue)
    webSpeechApiStore.speak(t('CBC_DEL_SPK_CONFIRMED')) // “Bloque eliminado”
  } else {
    webSpeechApiStore.speak(t('CBC_DEL_SPK_NOT_FOUND')) // opcional: “No se encontró el bloque a eliminar”
  }

  keyBoardHandlerStore.resetCurrentEvent()
  showConfirmDeleteCodeBlockDialog.value = false
  showDialog.value = false
}

// NEW: cancelar eliminación
const cancelDelete = () => {
  webSpeechApiStore.speak(t('CBC_DEL_SPK_CANCELLED')) // “Eliminación cancelada”
  keyBoardHandlerStore.resetCurrentEvent()
  showConfirmDeleteCodeBlockDialog.value = false
  showDialog.value = false
}

// NEW: accesos rápidos dentro del diálogo
const onConfirmDialogKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Tab') {
    if (focusables.length === 0) getFocusable()
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    const active = document.activeElement as HTMLElement | null

    if (e.shiftKey) {
      // Shift+Tab desde el primero → ir al último
      if (active === first || !confirmDialogContainer.value?.contains(active)) {
        e.preventDefault()
        last?.focus()
      }
    } else {
      // Tab desde el último → volver al primero
      if (active === last || !confirmDialogContainer.value?.contains(active)) {
        e.preventDefault()
        first?.focus()
      }
    }
  } else if (e.key === 'Enter') {
    e.preventDefault()
    confirmDelete()
  } else if (e.key === 'Escape') {
    e.preventDefault()
    cancelDelete()
  }
}

// Heurística simple para estimar cuánto esperar antes de enfocar botón
const msForSpeech = (text: string) => {
  // ~ 18-25 chars/seg. Ajuste conservador:
  const ms = Math.min(Math.max(text.length * 40, 600), 2000) // 0.6s–2s
  return ms
}

const onConfirmDialogShow = () => {
  // Pausa el handler global (ver sección B abajo) o, si no lo implementas, al menos resetea
  keyBoardHandlerStore.pause(true)   // <--- pausa el store

  allowFocusSpeak.value = false
  webSpeechApiStore.cancel()
  const msg = t('CBC_DEL_SPK_QUESTION') // “¿Está seguro… Use Tab…”
  webSpeechApiStore.speak(msg)

  const delay = msForSpeech(msg)
  // Enfocamos después de que termine (aprox) la pregunta,
  // así el @focus no interrumpe.
  setTimeout(() => {
    allowFocusSpeak.value = true
    getFocusable()
    confirmDeleteOkRef.value?.focus()
  }, delay)
}

const onConfirmDialogHide = () => {
  keyBoardHandlerStore.pause(false)  // <--- reanuda el store
  focusables = []
}

const onDialogButtonFocus = (which: 'ok' | 'cancel') => {
  if (!allowFocusSpeak.value) return
  webSpeechApiStore.cancel()
  webSpeechApiStore.speak(
    which === 'ok' ? t('CBC_DEL_ACCEPT_SELECTED') : t('CBC_DEL_CANCEL_SELECTED')
  )
}

const getFocusable = () => {
  if (!confirmDialogContainer.value) {
    focusables = []
    return
  }
  const selector = [
    'button',
    '[href]',
    'input',
    'select',
    'textarea',
    '[tabindex]:not([tabindex="-1"])'
  ].join(',')
  focusables = Array.from(
    confirmDialogContainer.value.querySelectorAll<HTMLElement>(selector)
  ).filter(el => !el.hasAttribute('disabled') && !el.getAttribute('aria-hidden'))
}

const calcNextChildLine = () => {
  const childs = codeBlockModelValue.value.codeBlockChilds ?? []
  const focusedIdx = childs.findIndex(cb => cb.hasFocus === true) // -1 si ninguno
  const insertAt = focusedIdx + 1        // se inserta DESPUÉS del enfocado; -1+1 = 0
  return insertAt + 1;                    // 1-based → línea real del nuevo hijo
}
//#endregion methods

//#region watchers

watch(
  () => codeBlockModelValue.value.hasFocus,
  (newValue, oldValue) => {

    if (newValue == true) {
      // console.log('nuevo foco')
      // console.log('Yo tengo el foco ' + props.codeBlockProps.codeBlockId)
      // console.log('focusedBlockRef.value ' + focusedBlockRef.value)


      if (focusedBlockRef.value) {
        // console.log('nuevo foco --------------------------------------------')
        // console.log('Yo tengo el foco ' + props.codeBlockProps.codeBlockId)
        // console.log('focusedBlockRef.value ' + focusedBlockRef.value)

        focusedBlockRef.value.focus()

        const buttonBoundingClientRect = focusedBlockRef.value.getBoundingClientRect();
        //console.log('buttonBoundingClientRect ' + buttonBoundingClientRect)

        const buttonOffsetTop = buttonBoundingClientRect.top + window.scrollY;
        //console.log('buttonOffsetTop ' + buttonOffsetTop)

        const scrollToPosition = buttonOffsetTop - 300;

        //console.log('scrollToPosition ' + scrollToPosition)


        window.scrollTo({ top: scrollToPosition });
        //window.scrollTo({ top: scrollToPosition, behavior: 'smooth' });



      }


    }
  }
)

watch(() => codeBlockModelValue.value.codeBlockOutputActive,
  (newValue, oldValue) => {
    if (codeBlockModelValue.value.codeBlockOutputs.length > 0) {
      codeBlockModelValue.value.codeBlockOutputs[0].outputActive = true
    }
  })

watch(
  () => keyBoardHandlerStore.currentEvent,
  (newValue, oldValue) => {
    if (newValue.eventName != 'nullEvent' && codeBlockModelValue.value.activeCodeBlock) {
      //keyBoardHandlerStore.resetCurrentEvent();
      if (showDialog.value == false) {
        if (newValue.eventName == 'ArrowDown') {



          const auxModelValue = { ...codeBlockModelValue.value }



          if (focusedIndex < codeBlockModelValue.value.codeBlockChilds.length - 1) {
            // console.log('if ok')
            // console.log('arreglar')
            auxModelValue.codeBlockChilds[focusedIndex].codeBlockOutputActive = false;
            focusedIndex = focusedIndex + 1;
            auxModelValue.codeBlockChilds[focusedIndex - 1].hasFocus = false;
            auxModelValue.codeBlockChilds[focusedIndex].hasFocus = true;

            emitSender(auxModelValue)


          }
          else {
            // console.log('Else ok')
            // console.log('Childs End')
          }


        }

        if (newValue.eventName == 'ArrowUp') {

          const auxModelValue = { ...codeBlockModelValue.value }

          if (focusedIndex > 0) {
            // console.log('if ok')
            // console.log('arreglar 2')
            auxModelValue.codeBlockChilds[focusedIndex].codeBlockOutputActive = false;
            focusedIndex = focusedIndex - 1;
            auxModelValue.codeBlockChilds[focusedIndex + 1].hasFocus = false;
            auxModelValue.codeBlockChilds[focusedIndex].hasFocus = true;

            emitSender(auxModelValue)


          }
          else {
            // console.log('Else ok')
            // console.log('Childs End')
          }

        }
        if (newValue.eventName == 'Tab') {

          const auxTabModelValue = { ...codeBlockModelValue.value }
          if (auxTabModelValue.codeBlockChilds[focusedIndex] && auxTabModelValue.codeBlockChilds[focusedIndex].canHaveChilds == true
            && auxTabModelValue.activeCodeBlock == true && auxTabModelValue.codeBlockChilds[focusedIndex].codeBlockChilds.length >= 0) {
            //console.log(' execcc --------------------- ' + auxTabModelValue.codeBlockId)
            auxTabModelValue.activeCodeBlock = false;
            //auxTabModelValue.codeBlockChilds[0].activeCodeBlock = true; //FIXME: arreglar la recursividad aqui
            //auxTabModelValue.codeBlockChilds[0].codeBlockChilds[0].hasFocus = true; //FIXME: arreglar la recursividad aqui
            //auxTabModelValue.codeBlockChilds[1].activeCodeBlock = true;
            auxTabModelValue.codeBlockChilds.forEach(child => child.hasFocus = false)
            auxTabModelValue.codeBlockChilds[focusedIndex].activeCodeBlock = true;
            if (auxTabModelValue.codeBlockChilds[focusedIndex].codeBlockChilds[0]) {
              auxTabModelValue.codeBlockChilds[focusedIndex].codeBlockChilds[0].hasFocus = true;
            }

            //focusedIndex = 0;
            keyBoardHandlerStore.resetCurrentEvent()

            // const setPropToFalse = (obj: TCodeBlock): void =>
            //   (obj.hasFocus = false, obj.codeBlockChilds?.forEach(setPropToFalse));

            // auxTabModelValue.codeBlockChilds[0].codeBlockChilds[0].hasFocus = true;

            emitSender(auxTabModelValue);

          }
        }
        if (newValue.eventName == 'Shift+Tab') {
          if (!(codeBlockModelValue.value.codeBlockType == ECodeBlockTypes.ROOT || codeBlockModelValue.value.codeBlockType == ECodeBlockTypes.FILE)) {
            codeBlockModelValue.value.codeBlockChilds.forEach(child => child.hasFocus = false)
            emit('emitTabShiftEvent');
          }
        }
        if (newValue.eventName == 'Command+') {
          // console.log('ADDDDDD')
          // showCreateCodeBlockDialog.value = true
        }
        if (newValue.eventName == 'Command1') {
          console.log('Command1 event')
          nextLineForDialog.value = calcNextChildLine()
          showDialog.value = true
          showCreateDeclareCodeBlockDialog.value = true
        }

        if (newValue.eventName == 'Command2') {
          console.log('Command3 event')
          nextLineForDialog.value = calcNextChildLine()
          showDialog.value = true
          showCreateOutputCodeBlockDialog.value = true
        }

        if (newValue.eventName == 'Command4') {
          console.log('Command4 event')
          nextLineForDialog.value = calcNextChildLine()
          showDialog.value = true
          showCreateOperateCodeBlockDialog.value = true
        }

        if (newValue.eventName == 'Command5') {
          console.log('Command5 event')
          nextLineForDialog.value = calcNextChildLine()
          showDialog.value = true
          showCreateIfCodeBlockDialog.value = true
        }

        if (newValue.eventName == 'Command6') {
          console.log('Command6 event')
          nextLineForDialog.value = calcNextChildLine()
          showDialog.value = true
          showCreateElseCodeBlockDialog.value = true
        }

        if (newValue.eventName == 'Command7') {
          console.log('Command7 event')
          nextLineForDialog.value = calcNextChildLine()
          showDialog.value = true
          showCreateForCodeBlockDialog.value = true
        }
        if (newValue.eventName == 'Command8') {
          console.log('Command8 event')
          nextLineForDialog.value = calcNextChildLine()
          showDialog.value = true
          showCreateWhileCodeBlockDialog.value = true
        }
        if (newValue.eventName == 'Delete') {
          console.log('Se elimina el bloque')
           openConfirmDeleteDialog()
          /*
          const auxDeleteModelValue = { ...codeBlockModelValue.value }
          if (auxDeleteModelValue.codeBlockChilds[focusedIndex] && auxDeleteModelValue.activeCodeBlock == true) {
            //console.log(' execcc --------------------- ' + auxDeleteModelValue.codeBlockId)

            console.warn('auxDeleteModelValue')
            console.warn(auxDeleteModelValue)

            console.warn('auxDeleteModelValue.codeBlockChilds[focusedIndex]')
            console.warn(auxDeleteModelValue.codeBlockChilds[focusedIndex])



            auxDeleteModelValue.codeBlockChilds = auxDeleteModelValue.codeBlockChilds.filter((item) => {
              return item.codeBlockGUID != auxDeleteModelValue.codeBlockChilds[focusedIndex].codeBlockGUID
            })


            // const filteredCB = auxDeleteModelValue.codeBlockChilds.filter((item) => {
            //   return item.codeBlockGUID != auxDeleteModelValue.codeBlockChilds[focusedIndex].codeBlockGUID
            // })

            // console.warn('filteredCB')
            // console.warn(filteredCB)

            //focusedIndex = 0;
            keyBoardHandlerStore.resetCurrentEvent()

            // const setPropToFalse = (obj: TCodeBlock): void =>
            //   (obj.hasFocus = false, obj.codeBlockChilds?.forEach(setPropToFalse));

            // auxDeleteModelValue.codeBlockChilds[0].codeBlockChilds[0].hasFocus = true;

            emitSender(auxDeleteModelValue);

          }
          */
        }
        
        if (newValue.eventName == 'Command8') {
          console.log('Command8 event')
          showDialog.value = true
          showCreateWhileCodeBlockDialog.value = true
        }

        if (newValue.eventName == 'Command9') {
          console.log('Command9 event')
          console.log(workspaceStore.getVariables)
        }

        if (newValue.eventName == 'Ctrl + Alt + A') {
          console.log('Ctrl + Alt + A event')
          //playOutput.value = true


          const auxModelValue = { ...codeBlockModelValue.value }
          if (auxModelValue.codeBlockChilds[focusedIndex].codeBlockOutputs.length > 0) {
            auxModelValue.codeBlockChilds[focusedIndex].codeBlockOutputActive = true;
            emitSender(auxModelValue)
          }


        }
        if (newValue.eventName == 'CurrentBlockEnterEvent') {
          console.log('CurrentBlockEnterEvent')
          //playOutput.value = true

        }


      }

      if (newValue.eventName == 'Escape') {
        console.log('Escape event')
        setShowDialogsFalse()
      }

    }

    if (newValue.eventName != 'nullEvent' && codeBlockModelValue.value.hasFocus) {
      if (newValue.eventName == 'PageUp') {
        console.log('PageUp event')
        console.warn('codeBlockModelValue.value')
        console.warn(codeBlockModelValue.value)
      }
      if (newValue.eventName == 'PageDown') {
        console.log('PageDown event')
        console.warn('codeBlockModelValue.value')
        console.warn(codeBlockModelValue.value)
      }
      if (newValue.eventName == 'F4Event') {
        //speechSynthesisStore.synthesizeCodeBlock(codeBlockModelValue.value)
        webSpeechApiStore.synthesizeCodeBlock(codeBlockModelValue.value)
        //playOutput.value = true

      }
    }
  }
)
// NEW: mantener flag de “hay diálogo abierto” sincronizado (opcional por seguridad)
watch(
  () => showConfirmDeleteCodeBlockDialog.value,
  (v) => { if (!v) showDialog.value = false }
)
//#endregion watchers
</script>

<script lang="ts">
import { defineComponent } from 'vue'
import { computed } from 'vue'
import { useWorkspaceStore } from 'src/stores/workspace-store'
import { v4 as uuidv4 } from 'uuid';
import { useWebSpeechApiStore } from 'src/stores/speech-synthesis-store'

export default defineComponent({
  name: 'CodeBlockComponent'
})
</script>

<style>
.blockHeader {
  display: flex;
  width: 100%;
}

.blockBody {
  display: flex;

}

.blockFooter {
  width: 100%;
  display: flex;
}

.blockProperties {

  width: 100%;
}



/* .blockContainer:after {
    content: "";
    position: absolute;
    top: 0%;
    left: 5%;
    margin-left: -15px;
    border: 15px solid transparent;
    border-top-color: #948d8d;
} */

.blockContainer {
  width: 100%;
  position: relative;
  padding: 20px;
  background-color: #fff;
  border-radius: 10px;
  border: 1px solid red;
  margin-bottom: 1px;
}

.blockContainer:before {
  content: "";
  position: absolute;
  top: 100%;
  left: 5%;
  margin-left: -15px;
  border: 15px solid transparent;
  border-top-color: #948d8d;
  z-index: 100;
}

.parametroContainer {
  display: flex;
  flex-direction: row;
}

.parametro {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.salidaContainer {
  display: flex;
  flex-direction: row;
  width: 100%;
}

.salida {
  display: flex;
  width: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.blockIsActive {
  background-color: green;
}

.blockTitle {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.blockChildrenContainer {
  margin-top: 5px;
  border: 1px solid blue;
  padding: 20px;
}

.blockItem {
  width: 100%;
  /* padding: 10px; */
}

.blockIsFocused {
  background-color: aqua;
}

.salidaBox {
  border: 1px solid black;
  width: auto;
  padding: 10px;
  width: 100%;
}

.outputItem {
  background-color: blanchedalmond;
}

.activeOutputItem {
  background-color: red;
}
</style>
