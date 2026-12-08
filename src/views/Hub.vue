<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { saveLocale } from '@/i18n'
import lucentIcon from '@/assets/img/AppIconDark.webp'
import clipfxIcon from '@/assets/img/ClipFXIcon.png'

const { t, locale } = useI18n()

const toggleLanguage = () => {
  const next = locale.value === 'en' ? 'ru' : 'en'
  locale.value = saveLocale(next)
}

const currentLangLabel = computed(() => (locale.value === 'en' ? 'RU' : 'EN'))
const lucentHref = computed(() =>
  locale.value === 'ru'
    ? 'https://nikalaichyksiarhei.github.io/LuCent/ru/'
    : 'https://nikalaichyksiarhei.github.io/LuCent/'
)
</script>

<template>
  <main class="hub-page">
    <div class="hub-glow hub-glow-left" aria-hidden="true"></div>
    <div class="hub-glow hub-glow-right" aria-hidden="true"></div>

    <section class="hub-center">
      <div class="hub-grid">
        <a :href="lucentHref" class="app-card app-card-lucent">
          <div class="app-card-inner">
            <img :src="lucentIcon" alt="LuCent App Icon" class="app-icon" />
            <div class="app-meta">
              <div class="app-title-row">
                <h2>LuCent</h2>
                <span class="app-badge">{{ t('hub.lucentBadge') }}</span>
              </div>
              <p>{{ t('hub.lucentDesc') }}</p>
            </div>
            <span class="app-cta">
              <span>{{ t('hub.open') }}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </span>
          </div>
        </a>

        <a href="https://nikalaichyksiarhei.github.io/ClipFX/" class="app-card app-card-tapfx">
          <div class="app-card-inner">
            <img :src="clipfxIcon" alt="ClipFX App Icon" class="app-icon" />
            <div class="app-meta">
              <div class="app-title-row">
                <h2>ClipFX</h2>
                <span class="app-badge app-badge-tapfx">{{ t('hub.clipfxBadge') }}</span>
              </div>
              <p>{{ t('hub.clipfxDesc') }}</p>
            </div>
            <span class="app-cta">
              <span>{{ t('hub.open') }}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </span>
          </div>
        </a>
      </div>
    </section>

    <div class="hub-footer" role="contentinfo">
      <span>&copy; 2026 Siarhei Nikalaichyk</span>
      <span class="hub-sep" aria-hidden="true">·</span>
      <a href="mailto:nikalaichyksiarhei@gmail.com">nikalaichyksiarhei@gmail.com</a>
      <span class="hub-sep" aria-hidden="true">·</span>
      <button
        type="button"
        class="hub-lang-btn"
        @click="toggleLanguage"
        :aria-label="t('hub.switchLanguage')"
      >
        {{ currentLangLabel }}
      </button>
    </div>
  </main>
</template>

<style scoped>
.hub-page {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 32px 20px 28px;
  position: relative;
  overflow: hidden;
  background: #121212;
  color: #f5f5f7;
}

.hub-glow {
  position: fixed;
  width: 560px;
  height: 560px;
  border-radius: 50%;
  filter: blur(110px);
  pointer-events: none;
  z-index: 0;
  opacity: 0.42;
}

.hub-glow-left {
  top: -180px;
  left: -120px;
  background: radial-gradient(circle, rgba(0, 150, 136, 0.36) 0%, rgba(0, 150, 136, 0) 70%);
}

.hub-glow-right {
  bottom: -200px;
  right: -120px;
  background: radial-gradient(circle, rgba(56, 217, 192, 0.3) 0%, rgba(56, 217, 192, 0) 70%);
}

.hub-center,
.hub-footer {
  position: relative;
  z-index: 1;
  max-width: 960px;
  width: 100%;
  margin: 0 auto;
}

.hub-center {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 0;
}

.hub-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.app-card {
  display: block;
  border-radius: 28px;
  padding: 28px;
  background: linear-gradient(160deg, rgba(38, 38, 41, 0.78) 0%, rgba(24, 24, 27, 0.86) 100%);
  backdrop-filter: saturate(180%) blur(24px);
  -webkit-backdrop-filter: saturate(180%) blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.35);
  transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
}

.app-card:hover {
  transform: translateY(-4px);
  color: #ffffff;
}

.app-card-lucent:hover {
  border-color: rgba(0, 150, 136, 0.65);
  box-shadow: 0 28px 60px rgba(0, 150, 136, 0.16);
}

.app-card-tapfx:hover {
  border-color: rgba(56, 217, 192, 0.65);
  box-shadow: 0 28px 60px rgba(56, 217, 192, 0.16);
}

.app-card-inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  height: 100%;
}

.app-icon {
  width: 88px;
  height: 88px;
  border-radius: 22px;
  object-fit: cover;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.app-meta {
  flex: 1;
}

.app-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 8px;
}

.app-title-row h2 {
  font-size: 1.65rem;
  font-weight: 800;
  margin: 0;
  text-align: left;
  letter-spacing: -0.02em;
  color: #ffffff;
}

.app-badge {
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  background: rgba(0, 150, 136, 0.18);
  color: #5eead4;
  border: 1px solid rgba(0, 150, 136, 0.35);
}

.app-badge-tapfx {
  background: rgba(56, 217, 192, 0.15);
  color: #38d9c0;
  border-color: rgba(56, 217, 192, 0.35);
}

.app-meta p {
  font-size: 0.98rem;
  line-height: 1.55;
  color: #b4b4bc;
  margin: 0;
}

.app-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.95rem;
  font-weight: 700;
  color: #ffffff;
  margin-top: 4px;
}

.app-cta svg {
  transition: transform 0.22s ease;
}

.app-card:hover .app-cta svg {
  transform: translateX(4px);
}

.hub-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 12px 0 0;
  background: transparent;
  border: none;
  font-size: 0.88rem;
  color: #8e8e93;
}

.hub-footer a {
  color: #a1a1aa;
}

.hub-footer a:hover {
  color: #38d9c0;
}

.hub-lang-btn {
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.05);
  color: #d1d1d6;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.hub-lang-btn:hover {
  border-color: rgba(56, 217, 192, 0.5);
  background: rgba(56, 217, 192, 0.1);
  color: #ffffff;
}

@media (max-width: 720px) {
  .hub-grid {
    grid-template-columns: 1fr;
  }

  .hub-center {
    padding: 32px 0;
  }

  .app-card {
    padding: 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-card,
  .app-cta svg,
  .hub-lang-btn {
    transition: none;
  }
}
</style>
