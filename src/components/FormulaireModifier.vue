<template>
  <v-dialog
    :model-value="modelValue"
    max-width="500"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <v-card>
      <v-card-title>Modifier un médicament</v-card-title>
      <v-card-text>
        <v-text-field
          v-model="medicamentModifie.nom"
          label="Nom"
        ></v-text-field>
        <v-text-field
          v-model="medicamentModifie.quantiteParUnite"
          label="Quantité par unité"
        ></v-text-field>
        <v-text-field
          v-model.number="medicamentModifie.prixUnitaire"
          label="Prix unitaire"
          type="number"
        ></v-text-field>
        <v-text-field
          v-model.number="medicamentModifie.unitesEnStock"
          label="Unités en stock"
          type="number"
        ></v-text-field>
        <v-text-field
          v-model.number="medicamentModifie.niveauDeReappro"
          label="Niveau de réappro"
          type="number"
        ></v-text-field>
        <v-text-field
          v-model="medicamentModifie.imageURL"
          label="URL de l'image"
        ></v-text-field>
      </v-card-text>
      <v-card-actions>
        <v-btn color="teal" @click="valider">Valider</v-btn>
        <v-btn @click="$emit('update:modelValue', false)">Annuler</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { reactive, watch } from 'vue';

const props = defineProps({
  modelValue: Boolean,
  medicament: Object,
});

const emit = defineEmits(['update:modelValue', 'modifier']);

const medicamentModifie = reactive({
  reference: null,
  nom: '',
  quantiteParUnite: '',
  prixUnitaire: 0,
  unitesEnStock: 0,
  niveauDeReappro: 0,
  imageURL: '',
});

// quand on ouvre le formulaire on copie les données du médicament
watch(
  () => props.medicament,
  (newVal) => {
    if (newVal) {
      medicamentModifie.reference = newVal.reference;
      medicamentModifie.nom = newVal.nom;
      medicamentModifie.quantiteParUnite = newVal.quantiteParUnite;
      medicamentModifie.prixUnitaire = newVal.prixUnitaire;
      medicamentModifie.unitesEnStock = newVal.unitesEnStock;
      medicamentModifie.niveauDeReappro = newVal.niveauDeReappro;
      medicamentModifie.imageURL = newVal.imageURL;
    }
  }
);

function valider() {
  emit('modifier', { ...medicamentModifie });
  emit('update:modelValue', false);
}
</script>
