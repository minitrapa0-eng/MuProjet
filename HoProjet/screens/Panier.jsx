import { View, Text, FlatList, Pressable } from 'react-native'
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState, useMemo } from 'react';
import styles from '../styles/style';
import { getPanier, addToPanier, removeFromPanier } from '../data/Data'
import { Ionicons } from '@expo/vector-icons';

// ============================================
// ÉCRAN PANIER - Affichage des articles ajoutés
// ============================================

const Panier = () => {
    const [refresh, setRefresh] = useState(0);

    // Force le re-render à chaque fois que l'écran est affiché
    useFocusEffect(
        useCallback(() => {
            setRefresh(prev => prev + 1);
        }, [])
    );

    // Fonction pour ajouter un article au panier
    const ajouterArticle = useCallback((produit) => {
        addToPanier(produit);
        // Force le re-render en changeant la valeur de refresh
        setRefresh(prev => prev + 1);
    }, []);

    // Fonction pour supprimer un article du panier
    const retirerArticle = useCallback((index) => {
        removeFromPanier(index);
        // Force le re-render en changeant la valeur de refresh
        setRefresh(prev => prev + 1);
    }, []);

    // useMemo pour récupérer le panier uniquement quand refresh change
    const panier = useMemo(() => getPanier(), [refresh]);

    // Grouper les produits par ID pour éviter les doublons dans l'affichage
    const panierGroupe = useMemo(() => {
        const groupes = {};
        panier.forEach((item, index) => {
            if (!groupes[item.id]) {
                groupes[item.id] = {
                    ...item,
                    quantite: 1,
                    indices: [index]
                };
            } else {
                groupes[item.id].quantite++;
                groupes[item.id].indices.push(index);
            }
        });
        return Object.values(groupes);
    }, [panier]);

    // Fonction pour calculer la quantité d'un produit dans le panier
    const getQuantite = useCallback((produitId) => {
        return panier.filter(p => p.id === produitId).length;
    }, [panier]);

    // useMemo pour mémoriser le style du container
    const containerStyle = useMemo(() => [styles.container, { backgroundColor:'#fafafa' }], []);

    // useMemo pour mémoriser le style du titre
    const titleStyle = useMemo(() => [styles.title, { marginBottom:8 }], []);

    // useCallback pour mémoriser keyExtractor
    const keyExtractor = useCallback((item, index) => item.id + '-' + index, []);

    // useMemo pour mémoriser le style du contentContainer
    const contentContainerStyle = useMemo(() => [styles.list, { paddingVertical:8 }], []);

    // useMemo pour mémoriser les styles (au niveau du composant)
    const itemStyle = useMemo(() => ({
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: '#fff',
        marginBottom: 8,
        borderRadius: 8
    }), []);

    // Style pour le conteneur des boutons + et -
    const buttonContainerStyle = useMemo(() => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8
    }), []);

    // Style pour le bouton d'ajout (+)
    const addButtonStyle = useMemo(() => ({
        backgroundColor: '#4A90E2',
        borderRadius: 6,
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
    }), []);

    // Style pour le bouton de suppression (-)
    const removeButtonStyle = useMemo(() => ({
        backgroundColor: '#e74c3c',
        borderRadius: 6,
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
    }), []);

    // Style pour le texte de quantité
    const quantityTextStyle = useMemo(() => ({
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        minWidth: 24,
        textAlign: 'center'
    }), []);

    // useCallback pour mémoriser renderItem
    const renderItem = useCallback(({ item }) => {
        const quantite = item.quantite || getQuantite(item.id);
        const dernierIndex = item.indices ? item.indices[item.indices.length - 1] : -1;

        return (
            <View style={itemStyle}>
                <Text style={[styles.cartItem, { flex: 1 }]}>• {item.name} - {item.prix}</Text>
                <View style={buttonContainerStyle}>
                    {/* Bouton supprimer (-) */}
                    <Pressable 
                        style={removeButtonStyle} 
                        onPress={() => {
                            if (dernierIndex !== -1) {
                                retirerArticle(dernierIndex);
                            }
                        }}
                        disabled={quantite === 0}
                    >
                        <Ionicons name="remove" size={20} color="#fff" />
                    </Pressable>
                    
                    {/* Quantité */}
                    <Text style={quantityTextStyle}>{quantite}</Text>
                    
                    {/* Bouton ajouter (+) */}
                    <Pressable 
                        style={addButtonStyle} 
                        onPress={() => ajouterArticle(item)}
                    >
                        <Ionicons name="add" size={20} color="#fff" />
                    </Pressable>
                </View>
            </View>
        );
    }, [ajouterArticle, retirerArticle, getQuantite, itemStyle, buttonContainerStyle, addButtonStyle, removeButtonStyle, quantityTextStyle]);

    return (
        <View style={containerStyle}>
            <Text style={titleStyle}>🛒 Mon Panier</Text>
            {/* Affiche la liste de tous les articles dans le panier */}
            {/* Chaque article affiche son nom, son prix et un bouton supprimer */}
            <FlatList
                data={panierGroupe}
                key={`panier-${refresh}`}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={contentContainerStyle}
            />
        </View>
    )
}

export default Panier


