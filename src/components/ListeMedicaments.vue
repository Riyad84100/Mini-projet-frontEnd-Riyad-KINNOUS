<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Médicaments</h1>
        <p class="page-desc">Consultez et gérez votre stock de médicaments</p>
      </div>
      <button class="btn-primary" @click="dialogAjouter = true">
        + Ajouter un médicament
      </button>
    </div>

    <div class="search-bar">
      <input
        v-model="recherche"
        type="text"
        placeholder="Rechercher un médicament..."
        class="search-input"
      />
      <span class="search-count"
        >{{ medicamentsFiltres.length }} résultat(s)</span
      >
    </div>

    <v-row>
      <v-col
        v-for="medicament in medicamentsFiltres"
        :key="medicament.reference"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <CarteMedicament
          :medicament="medicament"
          @supprimer="supprimerMedicament"
          @ajouterUnite="ajouterUnite"
          @supprimerUnite="supprimerUnite"
          @modifier="ouvrirModifier"
        />
      </v-col>
    </v-row>
  </div>

  <FormulaireAjout
    v-model="dialogAjouter"
    :categories="listeCategories"
    @ajouter="ajouterMedicament"
  />

  <FormulaireModifier
    v-model="dialogModifier"
    :medicament="medicamentAModifier"
    @modifier="modifierMedicament"
  />
</template>

<script setup>
import { reactive, ref, computed, onMounted } from 'vue';
import { Medicament } from '../Medicament.js';
import CarteMedicament from './CarteMedicament.vue';
import FormulaireAjout from './FormulaireAjout.vue';
import FormulaireModifier from './FormulaireModifier.vue';

const urlMedicaments =
  'https://back-miniprojet.onrender.com/api/medicaments?size=100';
const urlCategories = 'https://back-miniprojet.onrender.com/api/categories';

const listeMedicaments = reactive([]);
const listeCategories = reactive([]);
const recherche = ref('');
const dialogAjouter = ref(false);
const dialogModifier = ref(false);
const medicamentAModifier = ref(null);

const medicamentsFiltres = computed(() => {
  if (recherche.value === '') return listeMedicaments;
  return listeMedicaments.filter((m) =>
    m.nom.toLowerCase().includes(recherche.value.toLowerCase())
  );
});

function getMedicaments() {
  fetch(urlMedicaments, { method: 'GET' })
    .then((response) => {
      return response.json();
    })
    .then((dataJSON) => {
      dataJSON._embedded.medicaments.forEach((m) => {
        listeMedicaments.push(new Medicament(m));
      });
    })
    .catch((error) => {
      console.log(error);
    });
}

function getCategories() {
  fetch(urlCategories, { method: 'GET' })
    .then((response) => {
      return response.json();
    })
    .then((dataJSON) => {
      dataJSON._embedded.categories.forEach((c) => {
        listeCategories.push({
          libelle: c.libelle,
          url: c._links.self.href,
        });
      });
    })
    .catch((error) => {
      console.log(error);
    });
}

function supprimerMedicament(reference) {
  fetch(urlMedicaments.split('?')[0] + '/' + reference, { method: 'DELETE' })
    .then(() => {
      const index = listeMedicaments.findIndex(
        (m) => m.reference === reference
      );
      listeMedicaments.splice(index, 1);
    })
    .catch((error) => {
      console.log(error);
    });
}

function ajouterUnite(reference) {
  const index = listeMedicaments.findIndex((m) => m.reference === reference);
  const nouveauStock = listeMedicaments[index].unitesEnStock + 1;
  fetch(urlMedicaments.split('?')[0] + '/' + reference, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ unitesEnStock: nouveauStock }),
  })
    .then((response) => {
      return response.json();
    })
    .then((dataJSON) => {
      listeMedicaments[index] = new Medicament(dataJSON);
    })
    .catch((error) => {
      console.log(error);
    });
}

function supprimerUnite(reference) {
  const index = listeMedicaments.findIndex((m) => m.reference === reference);
  const nouveauStock = listeMedicaments[index].unitesEnStock - 1;
  fetch(urlMedicaments.split('?')[0] + '/' + reference, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ unitesEnStock: nouveauStock }),
  })
    .then((response) => {
      return response.json();
    })
    .then((dataJSON) => {
      listeMedicaments[index] = new Medicament(dataJSON);
    })
    .catch((error) => {
      console.log(error);
    });
}

function ajouterMedicament(data) {
  const body = {
    nom: data.nom,
    quantiteParUnite: data.quantiteParUnite,
    prixUnitaire: data.prixUnitaire,
    unitesEnStock: data.unitesEnStock,
    niveauDeReappro: data.niveauDeReappro,
    imageURL: data.imageURL,
    categorie: data.categorieUrl,
  };
  fetch(urlMedicaments.split('?')[0], {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
    .then((response) => {
      return response.json();
    })
    .then((dataJSON) => {
      listeMedicaments.push(new Medicament(dataJSON));
    })
    .catch((error) => {
      console.log(error);
    });
}

function ouvrirModifier(medicament) {
  medicamentAModifier.value = medicament;
  dialogModifier.value = true;
}

function modifierMedicament(data) {
  const reference = data.reference;
  fetch(urlMedicaments.split('?')[0] + '/' + reference, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
    .then((response) => {
      return response.json();
    })
    .then((dataJSON) => {
      const index = listeMedicaments.findIndex(
        (m) => m.reference === reference
      );
      listeMedicaments[index] = new Medicament(dataJSON);
    })
    .catch((error) => {
      console.log(error);
    });
}

onMounted(() => {
  getMedicaments();
  getCategories();
});
</script>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
}

.page-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: #1565c0;
  margin: 0;
}

.page-desc {
  color: #888;
  font-size: 0.9rem;
  margin: 4px 0 0 0;
}

.btn-primary {
  background-color: #1565c0;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.search-input {
  flex: 1;
  padding: 10px 16px;
  border: 1px solid #ddeeff;
  border-radius: 8px;
  font-size: 0.95rem;
  background: white;
  outline: none;
}

.search-count {
  color: #888;
  font-size: 0.85rem;
  white-space: nowrap;
}
</style>
