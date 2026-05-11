
const mongoose = require('mongoose');//importation de mongoose pour la connexion à MongoDB

const connectDB = async () => {//fonction asynchrone pour se connecter à la base de données
    try {//essai de connexion
        await mongoose.connect('mongodb://localhost:27017/prjdb');//connexion à la base de données MongoDB locale nommée instadb2
        console.log('connecté à MongoDB');//message de succès
    } catch (err) {//gestion des erreurs
        console.error('Erreur MongoDB:', err);//message d'erreur
    }
};

module.exports = connectDB;//exportation de la fonction de connexion à la base de données
     