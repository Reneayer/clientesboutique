import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Product from './ProductoCli';
import { MaterialCommunityIcons } from "@expo/vector-icons";

const Compras = ({ compras, setCompras }) => {
  const toggleCompra = (product) => {
    const safeCompras = Array.isArray(compras) ? [...compras] : [];
    if (!product || !product.id) {
      console.error('Producto inválido o id faltante:', product);
      return;
    }

    if (typeof setCompras !== 'function') {
      console.error('setCompras no es una función:', setCompras);
      return;
    }
    
    if (safeCompras.some(item => item.id === product.id)) {
      setCompras(safeCompras.filter(item => item.id !== product.id));
    } else {
      setCompras([...safeCompras, product]);
    }
  };

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <MaterialCommunityIcons name="cart-off" size={70} color="#999" />
      <Text style={styles.emptyText}>No tienes compras aún.</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tus Compras</Text>
      <FlatList
        data={compras}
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
            onToggleFavorite={() => toggleCompra(item)}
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

export default Compras;
