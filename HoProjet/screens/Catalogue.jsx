import { SafeAreaView} from 'react-native-safe-area-context';
import {Text, FlatList, Pressable, ActivityIndicator, Alert, TextInput} from 'react-native';
import styles from '../styles/style';
import { addToPanier, getPanier } from '../data/Data';
import Articles from '../components/Article';
import { View } from 'react-native';
import { useState, useCallback, useMemo, useEffect } from 'react';

// ============================================
// ÉCRAN CATALOGUE - Affichage des produits depuis la base de données
// ============================================

// URL de l'API backend
// Pour Android emulator, utilisez 'http://10.0.2.2:3000'
// Pour iOS simulator, utilisez 'http://localhost:3000'
// Pour appareil physique, utilisez l'IP locale de votre machine
const API_URL = __DEV__ ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

const Catalogue = ({navigation}) => {
    // État pour les produits chargés depuis le backend
    const [produits, setProduits] = useState([]);
    // État pour les produits filtrés (après recherche)
    const [produitsFiltres, setProduitsFiltres] = useState([]);
    // État pour le chargement
    const [loading, setLoading] = useState(true);
    // État pour la recherche
    const [searchQuery, setSearchQuery] = useState('');
    // État local pour le panier (initialisé depuis le panier global)
    const [panier, setPanier] = useState(getPanier());
    
    // Fonction pour charger les produits depuis le backend
    const chargerProduits = useCallback(async () => {
        try {
            setLoading(true);
            console.log(`🔍 Chargement depuis: ${API_URL}/api/produits`);
            
            const response = await fetch(`${API_URL}/api/produits`);
            
            if (!response.ok) {
                throw new Error(`Erreur HTTP ${response.status}`);
            }
            
            const data = await response.json();
            console.log(`✅ ${data.length} produit(s) chargé(s) depuis la base de données`);
            
            // Adapter le format des données du backend au format attendu par le frontend
            const produitsAdaptes = data.map((produit) => ({
                id: produit._id?.toString() || produit.id?.toString() || Math.random().toString(),
                name: produit.nom || 'Produit sans nom', // Le backend utilise "nom", le frontend attend "name"
                prix: produit.prix ? `${produit.prix}€` : '0€', // Convertir le prix Number en string avec €
                image: produit.image || `https://picsum.photos/200/200?random=${produit._id || Math.random()}`,
                // Conserver les autres propriétés
                categorie: produit.categorie,
                stock: produit.stock,
                disponible: produit.disponible,
                description: produit.description,
                tags: produit.tags
            }));
            
            setProduits(produitsAdaptes);
            setProduitsFiltres(produitsAdaptes); // Initialiser les produits filtrés
        } catch (error) {
            console.error('❌ Erreur:', error);
            Alert.alert(
                'Erreur de connexion', 
                'Impossible de charger les produits depuis la base de données.\n\nVérifiez que:\n1. Le serveur backend est démarré (node src/server.js)\n2. MongoDB est en cours d\'exécution\n3. L\'URL de l\'API est correcte'
            );
        } finally {
            setLoading(false);
        }
    }, []);

    // Charger les produits au montage du composant
    useEffect(() => {
        chargerProduits();
    }, [chargerProduits]);

    // Filtrer les produits selon la recherche
    useEffect(() => {
        if (searchQuery.trim() === '') {
            setProduitsFiltres(produits);
        } else {
            const filtres = produits.filter(produit =>
                produit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (produit.description && produit.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (produit.categorie && produit.categorie.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (produit.tags && produit.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())))
            );
            setProduitsFiltres(filtres);
        }
    }, [searchQuery, produits]);
    
    // useCallback pour mémoriser la fonction et éviter les re-renders du composant Article
    const ajouterAuPanier = useCallback((produit) => {
        // ÉTAPE 1 : Ajoute l'article dans le panier global (persistant)
        addToPanier(produit);
        
        // ÉTAPE 2 : Met à jour l'état local pour rafraîchir l'affichage du compteur
        setPanier((prev) => [...prev, produit]);
    }, []);


    // useMemo pour mémoriser le composant ItemSeparator
    const ItemSeparator = useMemo(() => () => <View style={styles.separator} />, []);

    // useMemo pour mémoriser le style du header
    const headerStyle = useMemo(() => ({
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 12
    }), []); 

    // useCallback pour la navigation vers le Panier
    const handleNavigateToPanier = useCallback(() => {
        navigation.navigate('Panier');
    }, [navigation]);

    // useMemo pour mémoriser le style du bouton Panier
    const panierButtonStyle = useMemo(() => ({
        marginLeft: 'auto',
        backgroundColor: '#10b981',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8
    }), []);

    // useMemo pour mémoriser le nombre d'articles
    const panierCount = useMemo(() => panier.length, [panier.length]);

    // useMemo pour mémoriser la fonction renderItem
    const renderItem = useCallback(({ item }) => (
        <Articles 
            item={item} 
            onAddToCart={() => ajouterAuPanier(item)}
        />
    ), [ajouterAuPanier]);

    // useCallback pour mémoriser keyExtractor
    const keyExtractor = useCallback((item) => item.id?.toString() || item._id?.toString() || Math.random().toString(), []);

    // Style pour la barre de recherche
    const searchBarStyle = useMemo(() => ({
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginHorizontal: 16,
        marginVertical: 12,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#e0e0e0'
    }), []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={headerStyle}>
        <Text style={styles.title}>Liste des Produits</Text>
        {/* Bouton Panier local dans le Catalogue - Affiche le nombre d'articles */}
        <Pressable onPress={handleNavigateToPanier} style={panierButtonStyle}>
          <Text style={{color:'#fff', fontWeight:'600'}}>Panier ({panierCount})</Text>
        </Pressable>
      </View>
      
      {/* Barre de recherche */}
      <TextInput
        style={searchBarStyle}
        placeholder="Rechercher un produit..."
        placeholderTextColor="#999"
        value={searchQuery}
        onChangeText={setSearchQuery}
        autoCapitalize="none"
        autoCorrect={false}
      />
      
      {/* Affichage du chargement */}
      {loading ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="large" color="#10b981" />
          <Text style={{marginTop: 12, color: '#666'}}>Chargement des produits...</Text>
        </View>
      ) : (
        <>
          {/* Liste de tous les produits disponibles depuis la base de données */}
          <FlatList
            data={produitsFiltres}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            ItemSeparatorComponent={ItemSeparator}
            contentContainerStyle={styles.list}
            ListEmptyComponent={
              <View style={{padding: 20, alignItems: 'center'}}>
                <Text style={{fontSize: 16, color: '#666'}}>
                  {searchQuery ? 'Aucun produit trouvé' : 'Aucun produit disponible'}
                </Text>
              </View>
            }
          />
          <View style={styles.cartContainer}>
            <Text style={styles.cartTitle}>🛒 Panier : {panierCount} article(s)</Text>
          </View>
        </>
      )}
      
    </SafeAreaView>
  );
};

export default Catalogue ;
