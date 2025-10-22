import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Product from './ProductoCli';
import { MaterialCommunityIcons } from "@expo/vector-icons";

const favoritos = ({ favorites, setFavorites }) => {
  const toggleFavorite = (product) => {
    const safeFavorites = Array.isArray(favorites) ? [...favorites] : [];
    if (!product || !product.id) {
      console.error('Producto inválido o id faltante:', product);
      return;
    }
    if (typeof setFavorites !== 'function') {
      console.error('setFavorites no es una función en Settings:', setFavorites);
      return;
    }
    if (safeFavorites.some(fav => fav.id === product.id)) {
      setFavorites(safeFavorites.filter(fav => fav.id !== product.id));
    } else {
      setFavorites([...safeFavorites, product]);
    }
  };

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <MaterialCommunityIcons name="heart-off-outline" size={70} color="#999" />
      <Text style={styles.emptyText}>No tienes favoritos aún.</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tus Favoritos</Text>
      <FlatList
        data={favorites}
        renderItem={({ item }) => (
          <Product
            image={item.image}
            price={item.price}
            name={item.name}
            category={item.category}
            marca={item.marca}
            color={item.color}
            timeAgo={item.timeAgo}
            isFavorite={true} 
            onToggleFavorite={() => toggleFavorite(item)}
          />
        )}
        keyExtractor={item => item.id}
        numColumns={2}
        ListEmptyComponent={renderEmptyList}
        contentContainerStyle={styles.productContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff', 
    padding: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000ff',
    textAlign: 'center',
    marginBottom: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#000000ff',
    fontSize: 16,
  },
  productContainer: {
    paddingBottom: 20,
    paddingHorizontal: 4,
  },
});

export default favoritos;