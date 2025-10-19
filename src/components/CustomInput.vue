<template>
  <div class="custom-input">
    <input
      :id="id"
      :name="name"
      :type="type"
      :value="innerValue"
      :placeholder="placeholder"
      :disabled="computedDisabled"
      :aria-label="ariaLabel"
      :autocomplete="autocomplete"
      ref="inputRef"
      @input="onInput"
      @keyup="onKeyup"
      @keyup.enter="onEnter"
      @keyup.esc="onEscape"
      @focus="$emit('focus')"
      @blur="onBlur">
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick, computed } from 'vue'
import { useWebSpeechApiStore } from 'src/stores/speech-synthesis-store'

type Model = string | number | boolean | null

interface Props {
  modelValue: Model
  type?: string
  hasFocus?: boolean
  /** Deshabilitar automáticamente cuando !hasFocus */
  disableWhenNoFocus?: boolean
  /** Forzar disabled manualmente (tiene prioridad si lo usas) */
  disabled?: boolean

  /** TTS por tecla */
  speakOnKey?: boolean
  /** Teclas excluidas de TTS */
  speakExceptKeys?: string[]

  /** Seleccionar el contenido al enfocar */
  selectOnFocus?: boolean
  /** Transformar a mayúsculas (útil para nombres de variables) */
  uppercase?: boolean

  id?: string
  name?: string
  placeholder?: string
  ariaLabel?: string
  autocomplete?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  hasFocus: false,
  disableWhenNoFocus: true,
  disabled: false,

  speakOnKey: true,
  speakExceptKeys: () => ['Tab'],

  selectOnFocus: false,
  uppercase: false,

  ariaLabel: '',
  autocomplete: 'off',
})

const emit = defineEmits<{
  (e: 'update:modelValue', v: Model): void
  (e: 'input', v: Model): void
  (e: 'enter', evt: KeyboardEvent): void
  (e: 'escape', evt: KeyboardEvent): void
  (e: 'focus'): void
  (e: 'blur'): void
}>()

const tts = useWebSpeechApiStore()

const inputRef = ref<HTMLInputElement | null>(null)
const innerValue = ref<Model>(props.modelValue ?? '')

watch(() => props.modelValue, (nv) => {
  innerValue.value = nv ?? ''
})

watch(() => props.hasFocus, async (has) => {
  if (has) {
    await nextTick()
    inputRef.value?.focus()
    if (props.selectOnFocus) inputRef.value?.select()
  } else {
    inputRef.value?.blur()
  }
})

const computedDisabled = computed(() => {
  // Si el padre decide disabled, respetamos eso; si no, lo calculamos con hasFocus
  return props.disabled || (props.disableWhenNoFocus && !props.hasFocus)
})

function normalize(v: any): any {
  if (props.uppercase && typeof v === 'string') return v.toUpperCase()
  return v
}

function onInput(e: Event) {
  const target = e.target as HTMLInputElement
  const raw = target.value
  const val = normalize(raw)
  innerValue.value = val
  if (val !== raw) target.value = val
  emit('update:modelValue', val)
  emit('input', val)
}

function onKeyup(e: KeyboardEvent) {
  if (!props.speakOnKey) return
  if (props.speakExceptKeys.includes(e.key)) return
  if (e.key === 'Enter' || e.key === 'Escape') return
  tts.speak(e.key)
}

function onEnter(e: KeyboardEvent) {
  emit('enter', e)
}

function onEscape(e: KeyboardEvent) {
  tts.cancel()
  emit('escape', e)
}

function onBlur() {
  emit('blur')
}

function focus() { inputRef.value?.focus() }
function blur() { inputRef.value?.blur() }

defineExpose({ focus, blur, el: inputRef })
</script>

<style scoped>
.custom-input input {
  margin-right: 10px;
}
.custom-input input:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
