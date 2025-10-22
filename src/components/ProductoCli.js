import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const Product = ({ image, price, name, category, marca, color, timeAgo, isFavorite, onToggleFavorite, isInCart, onAddCompra }) => {

  return (
    <View style={styles.container}>
      <Image source={{ uri: image }} style={styles.image} />
      <Text style={styles.price}>${price}</Text>
      <Text style={styles.name} numberOfLines={1} ellipsizeMode="tail">{name}</Text>
      <Text style={styles.category} numberOfLines={1} ellipsizeMode="tail">category{category}</Text>
      <Text style={styles.brand} numberOfLines={1} ellipsizeMode="tail">Marca: {marca}</Text>
      <Text style={styles.color} numberOfLines={1} ellipsizeMode="tail">Color: {color}</Text>
      <Text style={styles.timeAgo} numberOfLines={1} ellipsizeMode="tail">{timeAgo}</Text>
      <TouchableOpacity onPress={onToggleFavorite}>
        <MaterialCommunityIcons name={isFavorite ? "heart" : "heart-outline"} size={23} color="#e2137eff" style={styles.heart} />
      </TouchableOpacity>
      <TouchableOpacity onPress={onAddCompra} style={styles.cartButton}>
        <MaterialCommunityIcons name={isInCart ? "cart-check" : "cart-plus"} size={23} color={isInCart ? "#28a745" : "#007bff"} />
      </TouchableOpacity>
    </View>
  );
};

const cargarDatos = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "productos"));
      const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setProductos(data);
    } catch (error) {
      console.error("Error al obtener documentos: ", error);
    }
  };

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffffff',
    borderRadius: 8,
    padding: 25,
    margin: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    width: 220,
    justifyContent: 'space-between',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 4,
    marginBottom: 8,
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  name: {
    fontSize: 12,
    color: '#555',
    fontWeight: 'bold',
    marginBottom: 1,
  },
  category: {
    fontSize: 10,
    color: '#666',
    marginBottom: 1,
  },
  brand: {
    fontSize: 10,
    color: '#666',
    marginBottom: 1,
  },
  color: {
    fontSize: 10,
    color: '#666',
    marginBottom: 1,
  },
  timeAgo: {
    fontSize: 10,
    color: '#999',
    marginBottom: 2,
  },
  heartButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 6,
    elevation: 3,
  },
  cartButton: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 6,
    elevation: 3,
  },
});

export default Product;