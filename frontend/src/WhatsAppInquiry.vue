<script setup>
import { computed, reactive, ref, watch } from 'vue'
import PrivacyDialog from './PrivacyDialog.vue'
import { operatorWhatsAppUrl } from './operator-contact'
import { whatsappInquiryCopy } from './whatsapp-inquiry-data'

const props = defineProps({ locale: { type: String, required: true }, labels: { type: Object, required: true } })
const copy = computed(() => whatsappInquiryCopy[props.locale] || whatsappInquiryCopy.en)
const fields = [
  { name: 'contact_name', type: 'text', max: 150, placeholder: 'contactPlaceholder', autocomplete: 'name' },
  { name: 'email', type: 'email', max: 254, placeholder: 'emailPlaceholder', autocomplete: 'email' },
  { name: 'whatsapp', type: 'tel', max: 40, placeholder: 'whatsappPlaceholder', autocomplete: 'tel' },
  { name: 'country', type: 'text', max: 100, placeholder: 'countryPlaceholder', autocomplete: 'country-name' },
  { name: 'quantity', type: 'number', placeholder: 'quantityPlaceholder' },
  { name: 'project_name', type: 'text', max: 200, placeholder: 'projectPlaceholder' },
  { name: 'project_address', type: 'text', max: 500, placeholder: 'addressPlaceholder' },
]
const form = reactive(Object.fromEntries(fields.map(field => [field.name, ''])))
const formElement = ref(null)
const privacyDialog = ref(null)
const privacyRead = ref(false)
const privacyAccepted = ref(false)
const preparedUrl = ref('')
function isRequired(name) {
  if (name === 'email') return !form.whatsapp.trim()
  if (name === 'whatsapp') return !form.email.trim()
  return true
}
function handleInput(event) {
  event.target.setCustomValidity?.('')
  preparedUrl.value = ''
}
function acceptPrivacy() { privacyRead.value = true; privacyAccepted.value = true }
function openWhatsApp() {
  if (!privacyRead.value || !privacyAccepted.value) return
  const phone = form.whatsapp.trim()
  const phoneInput = formElement.value.elements.namedItem('whatsapp')
  const phoneValid = !phone || (/^[+\d\s().-]+$/.test(phone) && phone.replace(/\D/g, '').length >= 6 && phone.replace(/\D/g, '').length <= 20)
  phoneInput.setCustomValidity(phoneValid ? '' : props.labels.validation.whatsapp)
  if (!formElement.value.reportValidity()) return
  const message = [copy.value.messageTitle, '', ...fields.map(({ name }) => `${props.labels[name]}: ${String(form[name]).trim() || props.labels.empty}`)].join('\n')
  preparedUrl.value = `${operatorWhatsAppUrl}?text=${encodeURIComponent(message)}`
  window.open(preparedUrl.value, '_blank', 'noopener,noreferrer')
}
watch(() => props.locale, () => { preparedUrl.value = '' })
</script>

<template>
  <div class="whatsapp-inquiry">
    <div class="contact-panel-heading">
      <span class="contact-panel-number">WHATSAPP</span>
      <h2>{{ labels.formTitle }}</h2>
      <p>{{ labels.formIntro }}</p>
    </div>
    <form ref="formElement" class="contact-form" @submit.prevent="openWhatsApp" @input="handleInput">
      <fieldset class="contact-fields">
        <div class="whatsapp-fields">
          <div v-for="field in fields" :key="field.name" class="contact-field" :class="{ 'whatsapp-wide': ['contact_name', 'project_name', 'project_address'].includes(field.name) }">
            <label :for="`wa-${field.name}`">{{ labels[field.name] }} <span v-if="isRequired(field.name)" class="required-mark">*</span></label>
            <input :id="`wa-${field.name}`" v-model="form[field.name]" :name="field.name" :type="field.type" :required="isRequired(field.name)" :maxlength="field.max" :min="field.type === 'number' ? 1 : undefined" :max="field.type === 'number' ? 2147483647 : undefined" :step="field.type === 'number' ? 1 : undefined" :autocomplete="field.autocomplete" :placeholder="labels[field.placeholder]" :aria-describedby="['email', 'whatsapp'].includes(field.name) ? 'wa-contact-hint' : undefined">
          </div>
        </div>
        <p id="wa-contact-hint" class="contact-hint">{{ labels.contactHint }} {{ labels.whatsappHint }}</p>
        <div class="privacy-agreement">
          <button class="privacy-open" type="button" @click="privacyDialog.open()">{{ labels.privacyOpen }} <span aria-hidden="true">↗</span></button>
          <p class="contact-hint">{{ labels.privacyHint }}</p>
          <label class="privacy-checkbox"><input v-model="privacyAccepted" name="privacy_accepted" type="checkbox" required :disabled="!privacyRead"><span>{{ copy.consent }}</span></label>
        </div>
        <button class="contact-submit" type="submit" :disabled="!privacyRead || !privacyAccepted"><span>{{ copy.submit }}</span><span aria-hidden="true">↗</span></button>
        <p class="contact-use-note">{{ copy.intro }}</p>
        <div v-if="preparedUrl" class="whatsapp-prepared" role="status">
          <p>{{ copy.prepared }}</p>
          <a :href="preparedUrl" target="_blank" rel="noopener noreferrer">{{ copy.reopen }} ↗</a>
        </div>
      </fieldset>
    </form>
    <PrivacyDialog ref="privacyDialog" :locale="locale" :text="labels" @accepted="acceptPrivacy" />
  </div>
</template>

<style scoped>
.whatsapp-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 18px; }
.whatsapp-wide { grid-column: 1 / -1; }
.whatsapp-prepared { padding: 16px; border: 1px solid #c6dccb; background: #eff7ef; color: #30523e; font-size: 13px; line-height: 1.8; }
.whatsapp-prepared p { margin: 0 0 12px; }
.whatsapp-prepared a { text-decoration: underline; text-underline-offset: 4px; }
@media (max-width: 500px) { .whatsapp-fields { grid-template-columns: 1fr; } }
</style>
