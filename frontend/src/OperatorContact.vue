<script setup>
import { computed } from 'vue'
import { operatorContactCopy, operatorWhatsAppDisplay, operatorWhatsAppUrl } from './operator-contact'
const props = defineProps({ locale: { type: String, required: true } })
const text = computed(() => operatorContactCopy[props.locale] || operatorContactCopy.en)
</script>

<template>
  <section class="operator-contact" aria-labelledby="operator-contact-title">
    <div>
      <h2 id="operator-contact-title">{{ text.title }}</h2>
      <p>{{ text.note }}</p>
      <a class="operator-number" :href="operatorWhatsAppUrl" target="_blank" rel="noopener noreferrer" dir="ltr">WhatsApp: {{ operatorWhatsAppDisplay }}</a>
    </div>
    <a class="operator-whatsapp" :href="operatorWhatsAppUrl" target="_blank" rel="noopener noreferrer">{{ text.action }} <span aria-hidden="true">↗</span></a>
  </section>
</template>

<style scoped>
.operator-contact { grid-column: 1 / -1; display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 28px; border: 1px solid #d5e4d8; border-radius: 8px; background: #eff6ef; }
.operator-contact h2 { margin: 0; color: #214c3c; font-size: 22px; line-height: 1.5; }
.operator-contact p { margin: 10px 0; color: #586e61; font-size: 14px; line-height: 1.8; }
.operator-number { display: inline-block; color: #214c3c; font-size: 17px; font-weight: 600; line-height: 1.8; }
.operator-whatsapp { display: inline-flex; justify-content: center; align-items: center; gap: 16px; min-height: 48px; padding: 12px 20px; border-radius: 6px; color: #fff; background: #216646; font-size: 14px; line-height: 1.6; text-align: center; }
.operator-whatsapp:hover { background: #164e34; }
@media (max-width: 700px) {
  .operator-contact { flex-direction: column; align-items: stretch; padding: 22px 18px; }
  .operator-contact h2 { font-size: 20px; }
}
</style>
