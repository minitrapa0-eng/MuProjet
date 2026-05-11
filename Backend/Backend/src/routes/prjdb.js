const express = require('express');//importation d'express
const router = express.Router();
const ListProduit = require('../models/Produit');//importation du modele de produit

// Route pour obtenir tous les produits
router.get('/', async (req, res) => {//definit une route GET pour obtenir tous les produits
    try {
        const produits = await ListProduit.find();//utilise le modele ListProduit pour trouver tous les produits dans la base de donnees
        res.json(produits);//envoie les produits trouves en format JSON
    } catch (err) {
        res.status(500).json({ message: err.message });//envoie un message d'erreur en cas de probleme
    }   
});
module.exports = router;//exportation du routeur pour l'utiliser dans d'autres fichiers

