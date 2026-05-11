const mongoose = require('mongoose');//importation de mongoose pour definir le schema du produit

 

const ProduitSchema = new mongoose.Schema({//definition du schema du produit

  nom: String,//attributs du produit

  categorie: String,//attributs du produit

  prix: Number,

  stock: Number,

  disponible: Boolean,

  description: String,

  tags: [String],//tableau de tags

});

 

module.exports = mongoose.model('Listproduits', ProduitSchema );//exportation du modele de produit pour l'utiliser dans d'autres fichiers

