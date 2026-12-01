<!-- Type-checked by `vue-tsc` with `strictTemplates` (see tsconfig.json here). -->
<script setup lang="ts">
import { ref } from 'vue';
import { UndButton, UndDialog, UndSwitch, UndTextField } from '../../src/index.js';

const open = ref(false);
const name = ref('Asha');
const wifi = ref(true);
const keys: string[] = [];
</script>

<template>
  <!-- Native listeners on wrappers that declare their own emits. -->
  <UndButton variant="solid" @click="open = true" @keydown="(e: KeyboardEvent) => keys.push(e.key)">
    Open
  </UndButton>
  <UndTextField
    v-model="name"
    label="Name"
    @focus="(e: FocusEvent) => e.relatedTarget"
    @input="(e: InputEvent) => e.data"
  />
  <UndSwitch v-model="wifi" label="Wi-Fi" @blur="open = false" />
  <UndDialog
    :open="open"
    label="Hi"
    @und-open-change="(e: CustomEvent<{ open: boolean }>) => (open = e.detail.open)"
  />
  <!-- @vue-expect-error not a ButtonVariant -->
  <UndButton variant="bogus">Nope</UndButton>
  <!-- @vue-expect-error a click handler receives a MouseEvent -->
  <UndButton @click="(e: KeyboardEvent) => e.key">Nope</UndButton>
</template>
