// src/server.js
const app = require('./expressApp');//importation de l'application express depuis expressApp.js
const connectDB = require('./db');//importation de la fonction de connexion à la base de données

connectDB();//appel de la fonction pour se connecter à la base de données

// Démarrer le serveur sur toutes les interfaces (0.0.0.0) pour permettre les connexions depuis d'autres appareils
app.listen(3000, '0.0.0.0', () => {//demarrage du serveur sur le port 3000
    console.log('✅ Serveur démarré sur le port 3000');
    console.log('📡 API disponible sur:');
    console.log('   - http://localhost:3000/api/produits');
    console.log('   - http://10.0.2.2:3000/api/produits (Android emulator)');
});//message de confirmation
