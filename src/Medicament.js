export class Medicament {
  constructor(m) {
    this._reference = m.reference;
    this._nom = m.nom;
    this._quantiteParUnite = m.quantiteParUnite;
    this._prixUnitaire = m.prixUnitaire;
    this._unitesEnStock = m.unitesEnStock;
    this._niveauDeReappro = m.niveauDeReappro;
    this._imageURL = m.imageURL ?? '';
  }

  get reference() {
    return this._reference;
  }
  get nom() {
    return this._nom;
  }
  get quantiteParUnite() {
    return this._quantiteParUnite;
  }
  get prixUnitaire() {
    return this._prixUnitaire;
  }
  get unitesEnStock() {
    return this._unitesEnStock;
  }
  get niveauDeReappro() {
    return this._niveauDeReappro;
  }
  get imageURL() {
    return this._imageURL;
  }
}
