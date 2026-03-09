<template>
  <div class="carte">
    <div class="carte-image-container">
      <img :src="medicament.imageURL" class="carte-image" alt="médicament" />
      <span class="badge-stock"> Stock : {{ medicament.unitesEnStock }} </span>
    </div>

    <div class="carte-body">
      <h3 class="carte-nom">{{ medicament.nom }}</h3>
      <p class="carte-quantite">{{ medicament.quantiteParUnite }}</p>
      <div class="carte-infos">
        <span class="carte-reappro"
          >Réappro &lt; {{ medicament.niveauDeReappro }}</span
        >
      </div>
    </div>

    <div class="carte-actions">
      <button class="btn-modifier" @click="$emit('modifier', medicament)">
        Modifier
      </button>
      <div class="btn-group-stock">
        <button
          class="btn-stock btn-plus"
          @click="$emit('ajouterUnite', medicament.reference)"
        >
          +1
        </button>
        <button
          class="btn-stock btn-moins"
          @click="$emit('supprimerUnite', medicament.reference)"
        >
          -1
        </button>
      </div>
      <button
        class="btn-supprimer"
        @click="$emit('supprimer', medicament.reference)"
      >
        Supprimer
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  medicament: Object,
});

defineEmits(['supprimer', 'ajouterUnite', 'supprimerUnite', 'modifier']);
</script>

<style scoped>
.carte {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.07);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.carte-image-container {
  position: relative;
  height: 160px;
  background: #f0f4ff;
}

.carte-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.badge-stock {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 0.72rem;
  font-weight: 600;
  color: white;
  background-color: #1565c0;
}

.carte-body {
  padding: 14px 16px 10px;
  flex: 1;
}

.carte-nom {
  font-size: 0.95rem;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0 0 4px 0;
  line-height: 1.3;
}

.carte-quantite {
  font-size: 0.78rem;
  color: #888;
  margin: 0 0 10px 0;
}

.carte-infos {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.carte-reappro {
  font-size: 0.72rem;
  color: #aaa;
}

.carte-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px 14px;
  border-top: 1px solid #f0f4ff;
}

.btn-modifier {
  flex: 1;
  background: #e3f0ff;
  color: #1565c0;
  border: none;
  padding: 7px 0;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-group-stock {
  display: flex;
  gap: 4px;
}

.btn-stock {
  border: none;
  padding: 7px 10px;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
}

.btn-plus {
  background: #e8f5e9;
  color: #2e7d32;
}

.btn-moins {
  background: #fff3e0;
  color: #e65100;
}

.btn-supprimer {
  background: #ffebee;
  color: #c62828;
  border: none;
  padding: 7px 10px;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}
</style>
