<template>
  <div class="count-box">
    <button @click="handleSub" class="minus">-</button>
    <input :value="modelValue" @change="handleChange" class="inp" type="text">
    <button @click="handleAdd" class="add">+</button>
  </div>
</template>


<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'

const props = withDefaults(defineProps<{
  modelValue: number
}>(), {
  modelValue: 1,
})
const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void
}>()

function handleChange(e: Event) {
  const value = +(e.target as HTMLInputElement).value
  if (isNaN(value) || value < 1 ) {
    return
  }
  emit('update:modelValue', value)
}

function handleSub() {
  if (props.modelValue <= 1) {
    return
  }
  emit('update:modelValue', +props.modelValue - 1)
}

function handleAdd() {
  emit('update:modelValue', +props.modelValue + 1)
}
</script>

<style lang="less" scoped>
.count-box {
  width: 110px;
  display: flex;

  .add, .minus {
    width: 30px;
    height: 30px;
    outline: none;
    border: none;
    background-color: #efefef;
  }

  .inp {
    width: 40px;
    height: 30px;
    outline: none;
    border: none;
    margin: 0 5px;
    background-color: #efefef;
    text-align: center;
  }
}
</style>
