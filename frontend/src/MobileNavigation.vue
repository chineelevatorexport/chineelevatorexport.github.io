<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { languageDetails } from './site-languages'
import { pagePathname, sitePath } from './site-runtime'

const language = ref(document.documentElement.lang)
const labels = {
  zh: ['主要版塊導航', '首頁', '項目案例', '工程服務', '歡迎諮詢'],
  en: ['Main navigation', 'Home', 'Projects', 'Services', 'Contact'],
  ru: ['Основная навигация', 'Главная', 'Проекты', 'Услуги', 'Контакты'],
  th: ['เมนูหลัก', 'หน้าแรก', 'โครงการ', 'บริการ', 'ติดต่อ'],
  ar: ['التنقل الرئيسي', 'الرئيسية', 'المشاريع', 'الخدمات', 'تواصل معنا'],
  ms: ['Navigasi utama', 'Utama', 'Projek', 'Perkhidmatan', 'Hubungi'],
  vi: ['Điều hướng chính', 'Trang chủ', 'Dự án', 'Dịch vụ', 'Liên hệ'],
}
const text = computed(() => labels[languageDetails(language.value).code] || labels.en)
const links = [
  { path: '/', icon: 'M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9' },
  { path: '/cases/', icon: 'M3 21h18M5 21V5h9v16M14 9h5v12M8 8h3M8 12h3M8 16h3' },
  { path: '/services/', icon: 'm14 6 4 4M4 20l6-6M14 3a6 6 0 0 0-7 7L3 18a2 2 0 0 0 3 3l8-5a6 6 0 0 0 7-7l-5 4-5-5 3-5Z' },
  { path: '/contact/', icon: 'M21 11a9 9 0 0 1-9 9H8l-5 2 1-5a9 9 0 1 1 17-6ZM8 11h.01M12 11h.01M16 11h.01' },
]
const activePath = pagePathname.replace(/\/+$/, '') || '/'
let observer
onMounted(() => {
  language.value = document.documentElement.lang
  observer = new MutationObserver(() => { language.value = document.documentElement.lang })
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <nav class="mobile-navigation" :aria-label="text[0]">
    <a v-for="(link, index) in links" :key="link.path" :href="sitePath(link.path)" :aria-current="activePath === (link.path.replace(/\/+$/, '') || '/') ? 'page' : undefined">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path :d="link.icon" /></svg>
      <span>{{ text[index + 1] }}</span>
    </a>
  </nav>
</template>

<style scoped>
.mobile-navigation { display: none; }
@media (max-width: 1100px) {
  .mobile-navigation { position: fixed; inset-inline: 0; bottom: 0; z-index: 40; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); padding: 6px max(8px, env(safe-area-inset-right)) calc(6px + env(safe-area-inset-bottom)) max(8px, env(safe-area-inset-left)); border-top: 1px solid #d5dedb; background: #fff; color: #4b625b; box-shadow: 0 -4px 20px #102b3512; font-family: inherit; }
  .mobile-navigation a { display: flex; min-width: 0; min-height: 58px; flex-direction: column; align-items: center; justify-content: center; gap: 5px; padding: 5px 4px; border-radius: 8px; text-decoration: none; color: inherit; font-size: 12px; font-weight: 500; line-height: 1.35; text-align: center; overflow-wrap: anywhere; -webkit-tap-highlight-color: transparent; }
  .mobile-navigation a[aria-current="page"] { color: #174c3b; background: #eaf2ed; font-weight: 700; }
  .mobile-navigation a:focus-visible { outline: 2px solid #174c3b; outline-offset: -2px; }
  .mobile-navigation svg { display: block; width: 22px; height: 22px; flex-shrink: 0; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
}
</style>
