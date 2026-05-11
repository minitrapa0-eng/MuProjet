import {Image, Text, View, Pressable } from "react-native";
import { memo, useMemo, useState } from "react";
import styles from '../styles/style';

// Composant pour afficher un produit
// React.memo pour éviter les re-renders inutiles si les props n'ont pas changé
const Articles = memo(({item, onAddToCart}) => {
  const [showDetails, setShowDetails] = useState(false);

  // Style pour le bouton "Ajouter au panier"
  const buttonStyle = useMemo(() => ({
    backgroundColor: '#10b981',
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 8,
    alignItems: 'center',
  }), []);

  const buttonTextStyle = useMemo(() => ({
    color: '#fff',
    fontWeight: '600',
    fontSize: 14
  }), []);

  // Style pour le bouton "Afficher/Masquer les détails"
  const detailsButtonStyle = useMemo(() => ({
    backgroundColor: '#6B7280',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 8,
    alignItems: 'center',
  }), []);

  const detailsButtonTextStyle = useMemo(() => ({
    color: '#fff',
    fontWeight: '500',
    fontSize: 12
  }), []);

  // Style pour les détails
  const detailsContainerStyle = useMemo(() => ({
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  }), []);

  const detailTextStyle = useMemo(() => ({
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
  }), []);

  const tagStyle = useMemo(() => ({
    backgroundColor: '#E5E7EB',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 6,
    marginBottom: 6,
    fontSize: 12,
    color: '#374151',
  }), []);

  return (
    <View style={styles.articleContainer}>
      <Image source={{ uri: item.image}} style={styles.image}/>
      <View style={styles.info}>
        <Text style={styles.nom}>{item.name}</Text>
        <Text style={styles.prix}>{item.prix}</Text>
        
        {/* Bouton Afficher/Masquer les détails */}
        <Pressable 
          style={detailsButtonStyle} 
          onPress={() => setShowDetails(!showDetails)}
        >
          <Text style={detailsButtonTextStyle}>
            {showDetails ? 'Masquer les détails' : 'Afficher les détails'}
          </Text>
        </Pressable>

        {/* Détails du produit */}
        {showDetails && (
          <View style={detailsContainerStyle}>
            {item.description && (
              <Text style={detailTextStyle}>
                <Text style={{fontWeight: '600'}}>Description: </Text>
                {item.description}
              </Text>
            )}
            {item.categorie && (
              <Text style={detailTextStyle}>
                <Text style={{fontWeight: '600'}}>Catégorie: </Text>
                {item.categorie}
              </Text>
            )}
            {item.stock !== undefined && (
              <Text style={detailTextStyle}>
                <Text style={{fontWeight: '600'}}>Stock: </Text>
                {item.stock} disponible{item.stock > 1 ? 's' : ''}
              </Text>
            )}
            {item.disponible !== undefined && (
              <Text style={detailTextStyle}>
                <Text style={{fontWeight: '600'}}>Disponibilité: </Text>
                <Text style={{color: item.disponible ? '#10b981' : '#e74c3c'}}>
                  {item.disponible ? 'Disponible' : 'Non disponible'}
                </Text>
              </Text>
            )}
            {item.tags && item.tags.length > 0 && (
              <View style={{marginTop: 8}}>
                <Text style={[detailTextStyle, {fontWeight: '600', marginBottom: 4}]}>Tags:</Text>
                <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
                  {item.tags.map((tag, index) => (
                    <Text key={index} style={tagStyle}>
                      {tag}
                    </Text>
                  ))}
                </View>
              </View>
            )}
          </View>
        )}

        <Pressable 
          style={buttonStyle} 
          onPress={onAddToCart}
        >
          <Text style={buttonTextStyle}>Ajouter au panier</Text>
        </Pressable>
      </View>
    </View>
  );
});

Articles.displayName = 'Articles';

export default Articles