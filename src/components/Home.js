import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, ScrollView } from 'react-native';
import Category from './categoria';
import Product from './producto';

const categories = [
    { name: 'Camisa', icon: 'shirt-outline' },
    { name: 'Zapato', icon: 'shoe-formal' },
    { name: 'Corbata', icon: 'tie' },
    { name: 'Pantalón', icon: 'pants' },
];

const products = [
    { id: '1', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop', price: 25, name: 'Camisa de botones', category: 'Camisa', marca: 'Gucci', color: 'Blanco', timeAgo: '4 hours ago' },
    { id: '2', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop', price: 15, name: 'Corbata elegante', category: 'Corbata', marca: 'H&M', color: 'Rojo', timeAgo: '8 hours ago' },
    { id: '3', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop', price: 25, name: 'zapatos de vestir', category: 'zapato', marca: 'Adidas', color: 'cafe', timeAgo: '4 hours ago' },
    { id: '4', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop', price: 25, name: 'pantalon fino', category: 'pantalon', marca: 'Zara', color: 'cafe', timeAgo: '4 hours ago' },
];

const HomeContent = ({ navigation, favorites, setFavorites }) => {
    const [search, setSearch] = useState('');

    const filteredProducts = products.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase()) ||
        item.marca.toLowerCase().includes(search.toLowerCase()) ||
        item.color.toLowerCase().includes(search.toLowerCase())
    );

    const toggleFavorite = (product) => {
        if (favorites.some(fav => fav.id === product.id)) {
            setFavorites(favorites.filter(fav => fav.id !== product.id));
        } else {
            setFavorites([...favorites, product]);
        }
    };

    const handleCategoryPress = (categoryName) => {
        setSearch(categoryName);
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.search}
                placeholder="Search"
                placeholderTextColor="#312626ff"
                value={search}
                onChangeText={setSearch}
            />
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.categoryScroll}
                contentContainerStyle={styles.categoryContainer}
            >
                {categories.map((cat, index) => (
                    <Category key={index} name={cat.name} icon={cat.icon} onPress={() => handleCategoryPress(cat.name)} />
                ))}
            </ScrollView>
            <Text style={styles.newsTitle}>News</Text>
            <FlatList
                data={filteredProducts}
                renderItem={({ item }) => (
                    <Product
                        image={item.image}
                        price={item.price}
                        name={item.name}
                        category={item.category}
                        marca={item.marca}
                        color={item.color}
                        timeAgo={item.timeAgo}
                        isFavorite={favorites.some(fav => fav.id === item.id)}
                        onToggleFavorite={() => toggleFavorite(item)}
                    />
                )}
                keyExtractor={item => item.id}
                numColumns={2}
                style={styles.productList}
                contentContainerStyle={styles.productContainer}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1, 
    },
    search: {
        backgroundColor: '#000000ff',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        margin: 10,
        fontSize: 16,
        borderWidth: 1,
        borderColor: 'rgba(33, 34, 39, 0.2)',
    },
    categoryScroll: {
    },
    categoryContainer: {
        paddingHorizontal: 16,
        paddingVertical: 0,
    },
    newsTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
        marginLeft: 10,
        marginTop:-540,
    },
    productList: {
        flex: 1,
        marginTop: 0, // Eliminado margen superior
    },
    productContainer: {
        paddingBottom: 10, // Reducido padding inferior
        paddingHorizontal: 4,
        paddingTop: 0,
    },
});

export default HomeContent;