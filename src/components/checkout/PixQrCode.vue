<script setup lang="ts">
import QRCode from 'qrcode'
import { ref, watchEffect } from 'vue'

const props = defineProps<{ value: string }>()
const src = ref('')

watchEffect(async () => {
  src.value = await QRCode.toDataURL(props.value, { width: 240 })
})
</script>

<template>
  <img v-if="src" :src="src" alt="QR Code de demonstração (mock)" width="240" height="240" />
</template>
