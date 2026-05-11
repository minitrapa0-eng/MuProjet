import * as SQLite from 'expo-sqlite';

let db = null;

export const openDB = async () => {
    if (db) {
        return db;
    }
    try {
        db = await SQLite.openDatabaseAsync('MydbInsta');
        console.log('✅ Base de données ouverte avec succès');
        return db;
    } catch (error) {
        console.error('❌ Erreur lors de l\'ouverture de la base de données:', error);
        throw error;
    }
};

