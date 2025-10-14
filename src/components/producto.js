import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const Product = ({ image, price, name, category, marca, color, timeAgo, isFavorite, onToggleFavorite }) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: image }} style={styles.image} />
      <Text style={styles.price}>${price}</Text>
      <Text style={styles.name} numberOfLines={1} ellipsizeMode="tail">{name}</Text>
      <Text style={styles.category} numberOfLines={1} ellipsizeMode="tail">{category}</Text>
      <Text style={styles.brand} numberOfLines={1} ellipsizeMode="tail">Marca: {marca}</Text>
      <Text style={styles.color} numberOfLines={1} ellipsizeMode="tail">Color: {color}</Text>
      <Text style={styles.timeAgo} numberOfLines={1} ellipsizeMode="tail">{timeAgo}</Text>
      <TouchableOpacity onPress={onToggleFavorite}>
        <MaterialCommunityIcons name={isFavorite ? "heart" : "heart-outline"} size={16} color="#79306bff" style={styles.heart} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 25, // Reducido padding para ahorrar espacio
    margin: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    width: 160,
    justifyContent: 'space-between', // Asegurar distribución uniforme
  },
  image: {
    width: '100%',
    height: 100,
    borderRadius: 4,
    marginBottom: 2, // Reducido margen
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
  heart: {
    position: 'absolute',
    top: 5,
    right: 5,
  },
});

export default Product;