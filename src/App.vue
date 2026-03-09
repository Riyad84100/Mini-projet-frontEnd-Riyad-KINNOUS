<template>
  <v-app>
    <v-app-bar color="#1565C0" elevation="2" height="64">
      <div class="navbar-content">
        <div class="navbar-logo">
          <!-- Croix médicale SVG -->
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="32" height="32" rx="6" fill="white" />
            <rect x="13" y="4" width="6" height="24" rx="2" fill="#1565C0" />
            <rect x="4" y="13" width="24" height="6" rx="2" fill="#1565C0" />
          </svg>
          <div class="navbar-titles">
            <span class="navbar-title">PharmaGestion</span>
            <span class="navbar-subtitle">Système de gestion de pharmacie</span>
          </div>
        </div>
      </div>
    </v-app-bar>

    <v-main style="background-color: #f5f7fa">
      <v-container class="py-8" style="max-width: 1400px">
        <PageMedicaments />
      </v-container>
    </v-main>

    <v-footer color="#1565C0" height="48">
      <div class="footer-content">
        <span>© 2026 PharmaGestion — Tous droits réservés</span>
      </div>
    </v-footer>
  </v-app>
</template>

<script setup>
import PageMedicaments from './pages/PageMedicaments.vue';
</script>

<style>
* {
  font-family: 'Segoe UI', Roboto, sans-serif;
}

.navbar-content {
  width: 100%;
  padding: 0 16px;
}

.navbar-logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.navbar-titles {
  display: flex;
  flex-direction: column;
}

.navbar-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: white;
  line-height: 1.2;
}

.navbar-subtitle {
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.2;
}

.footer-content {
  width: 100%;
  text-align: center;
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.82rem;
}
</style>
