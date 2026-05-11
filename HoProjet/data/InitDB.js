import { openDB } from './db';

export const InitDB = async () => {
  try {
    const db = await openDB();

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS Users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        Nom TEXT,
        Email TEXT,
        Password TEXT
      );
    `);

    console.log('✅ Table "Users" créée avec succès');
    
    // Afficher tous les utilisateurs dans le terminal
    const users = await db.getAllAsync('SELECT * FROM Users;');
    console.log('📋 Utilisateurs dans la base de données:', users);
    console.log('👥 Nombre total d\'utilisateurs:', users.length);
    
  } catch (error) {
    console.error('❌ Erreur lors de l\'initialisation de la base de données:', error);
    throw error;
  }
};

