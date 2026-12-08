<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import lucentIcon from '@/assets/img/AppIconDark.webp'
import clipfxIcon from '@/assets/img/ClipFXIcon.png'

const { t, locale } = useI18n()

const toggleLanguage = () => {
  locale.value = locale.value === 'en' ? 'ru' : 'en'
}

const currentLangLabel = computed(() => (locale.value === 'en' ? 'RU' : 'EN'))
</script>

<template>
  <main class="hub-page">
    <div class="hub-glow hub-glow-left" aria-hidden="true"></div>
    <div class="hub-glow hub-glow-right" aria-hidden="true"></div>

    <div class="hub-topbar">
      <div class="hub-brand-pill">
        <span class="hub-dot" aria-hidden="true"></span>
        <span>{{ t('hub.eyebrow') }}</span>
      </div>

      <button
        type="button"
        class="hub-lang-btn"
        @click="toggleLanguage"
        :aria-label="t('hub.switchLanguage')"
      >
        {{ currentLangLabel }}
      </button>
    </div>

    <section class="hub-center">
      <header class="hub-header">
        <h1>{{ t('hub.title') }}</h1>
        <p>{{ t('hub.subtitle') }}</p>
      </header>

      <div class="hub-grid">
        <a href="https://nikalaichyksiarhei.github.io/LuCent/" class="app-card app-card-lucent">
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

    <footer class="hub-footer">
      <span>&copy; 2026 Siarhei Nikalaichyk</span>
      <span class="hub-sep" aria-hidden="true">·</span>
      <a href="mailto:nikalaichyksiarhei@gmail.com">nikalaichyksiarhei@gmail.com</a>
    </footer>
  </main>
</template>

<style scoped>
.hub-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 28px 20px 32px;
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

.hub-topbar,
.hub-center,
.hub-footer {
  position: relative;
  z-index: 1;
  max-width: 960px;
  width: 100%;
  margin: 0 auto;
}

.hub-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.hub-brand-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  border-radius: 999px;
  background: rgba(28, 28, 30, 0.72);
  backdrop-filter: saturate(180%) blur(18px);
  -webkit-backdrop-filter: saturate(180%) blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.875rem;
  font-weight: 600;
  color: #d1d1d6;
}

.hub-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: linear-gradient(135deg, #009688, #38d9c0);
  box-shadow: 0 0 12px rgba(56, 217, 192, 0.75);
}

.hub-lang-btn {
  min-width: 48px;
  height: 38px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(38, 38, 41, 0.75);
  backdrop-filter: saturate(180%) blur(18px);
  -webkit-backdrop-filter: saturate(180%) blur(18px);
  color: #f5f5f7;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: transform 0.22s ease, border-color 0.22s ease, background-color 0.22s ease;
}

.hub-lang-btn:hover {
  transform: translateY(-1px);
  border-color: rgba(56, 217, 192, 0.55);
  background: rgba(50, 50, 54, 0.9);
}

.hub-center {
  padding: 48px 0;
}

.hub-header {
  text-align: center;
  max-width: 620px;
  margin: 0 auto 44px;
}

.hub-header h1 {
  font-size: clamp(2.1rem, 4.5vw, 3.1rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 12px;
  color: #ffffff;
}

.hub-header p {
  font-size: 1.05rem;
  color: #a1a1aa;
}

.hub-grid {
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
  font-size: 0.88rem;
  color: #8e8e93;
}

.hub-footer a {
  color: #a1a1aa;
}

.hub-footer a:hover {
  color: #38d9c0;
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
