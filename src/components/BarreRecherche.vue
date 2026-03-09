<template>
  <v-text-field
    :model-value="modelValue"
    label="Rechercher un médicament"
    prepend-icon="mdi-magnify"
    clearable
    @update:model-value="$emit('update:modelValue', $event)"
  ></v-text-field>
</template>

<script setup>
defineProps({
  modelValue: String,
});
defineEmits(['update:modelValue']);
</script>
