// src/expressApp.js
const express = require('express');//importation d'express
const cors = require('cors');//importation de cors pour gerer les requetes cross-origin
const ProduitRoutes = require('./routes/prjdb');//importation des routes de produits

const app = express();//creation de l'application express

app.use(cors());//utilisation de cors pour toutes les routes
app.use(express.json());//middleware pour parser le corps des requetes en JSON

//dit à express: toutes les routes definies dans ProduitRoutes doivent etre accessibles via le chemin /api/produits
app.use('/api/produits', ProduitRoutes);//routes de produits

module.exports = app;//exportation de l'application express