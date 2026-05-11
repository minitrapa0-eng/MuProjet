import { openDB } from './db';

export const InsertUser = async (Nom, Email, Password) => {
    const db = await openDB();
    await db.runAsync('INSERT INTO Users (Nom, Email, Password) VALUES (?, ?, ?);', [Nom, Email, Password]);
    console.log(`✅ Utilisateur "${Nom}" ajouté à la base de données`);
    
    // Afficher tous les utilisateurs après l'insertion
    const users = await db.getAllAsync('SELECT * FROM Users;');
    console.log('📋 Liste complète des utilisateurs:', users);
    console.log('👥 Total:', users.length, 'utilisateur(s)');
};

export const VerifUser = async (email, motDePasse) => {
  const db = await openDB();
  const result = await db.getAllAsync(
    'SELECT * FROM Users WHERE Email = ? AND Password = ?;',
    [email, motDePasse]
  );
  
  if (result.length > 0) {
    console.log('✅ Utilisateur trouvé:', result[0]);
  } else {
    console.log('❌ Aucun utilisateur trouvé avec ces identifiants');
  }
  
  return result.length > 0 ? result[0] : null;
};

// Fonction pour récupérer tous les utilisateurs
export const GetAllUsers = async () => {
  const db = await openDB();
  const result = await db.getAllAsync('SELECT * FROM Users;');
  console.log('📋 Tous les utilisateurs:', result);
  return result;
};

