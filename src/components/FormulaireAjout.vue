<template>
  <v-dialog
    :model-value="modelValue"
    max-width="500"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <v-card>
      <v-card-title>Nouveau médicament</v-card-title>
      <v-card-text>
        <v-text-field
          v-model="nouveauMedicament.nom"
          label="Nom"
        ></v-text-field>
        <v-text-field
          v-model="nouveauMedicament.quantiteParUnite"
          label="Quantité par unité"
        ></v-text-field>
        <v-text-field
          v-model.number="nouveauMedicament.prixUnitaire"
          label="Prix unitaire"
          type="number"
        ></v-text-field>
        <v-text-field
          v-model.number="nouveauMedicament.unitesEnStock"
          label="Unités en stock"
          type="number"
        ></v-text-field>
        <v-text-field
          v-model.number="nouveauMedicament.niveauDeReappro"
          label="Niveau de réappro"
          type="number"
        ></v-text-field>
        <v-text-field
          v-model="nouveauMedicament.imageURL"
          label="URL de l'image"
        ></v-text-field>
        <v-select
          v-model="nouveauMedicament.categorieUrl"
          :items="categories"
          item-title="libelle"
          item-value="url"
          label="Catégorie"
        ></v-select>
      </v-card-text>
      <v-card-actions>
        <v-btn color="teal" @click="valider">Valider</v-btn>
        <v-btn @click="$emit('update:modelValue', false)">Annuler</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { reactive } from 'vue';

defineProps({
  modelValue: Boolean,
  categories: Array,
});

const emit = defineEmits(['update:modelValue', 'ajouter']);

const nouveauMedicament = reactive({
  nom: '',
  quantiteParUnite: '',
  prixUnitaire: 0,
  unitesEnStock: 0,
  niveauDeReappro: 0,
  imageURL: '',
  categorieUrl: '',
});

function valider() {
  emit('ajouter', { ...nouveauMedicament });
  nouveauMedicament.nom = '';
  nouveauMedicament.quantiteParUnite = '';
  nouveauMedicament.prixUnitaire = 0;
  nouveauMedicament.unitesEnStock = 0;
  nouveauMedicament.niveauDeReappro = 0;
  nouveauMedicament.imageURL = '';
  nouveauMedicament.categorieUrl = '';
  emit('update:modelValue', false);
}
</script>
