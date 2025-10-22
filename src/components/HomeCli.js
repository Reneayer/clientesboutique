import React, { useState , useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, ScrollView } from 'react-native';
import Category from './CategoriaCli';
import Product from './ProductoCli';
import HeaderComponent from './HeaderCli';

const categories = [
    { name: 'Camisa', icon: 'tshirt-v-outline' },
    { name: 'Zapato', icon: 'shoe-formal' },
    { name: 'Corbata', icon: 'tie' },
    { name: 'Pantalón', icon: 'hanger' },
];

const products = [
    { id: '1', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop', price: 25, name: 'Camisa de botones', category: 'Camisa', marca: 'Gucci', color: 'Blanco', timeAgo: '4 hours ago' },
    { id: '2', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop', price: 15, name: 'Corbata elegante', category: 'Corbata', marca: 'H&M', color: 'Rojo', timeAgo: '8 hours ago' },
    { id: '3', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop', price: 25, name: 'zapatos de vestir', category: 'zapato', marca: 'Adidas', color: 'cafe', timeAgo: '4 hours ago' },
    { id: '4', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop', price: 25, name: 'pantalón fino', category: 'pantalón', marca: 'Zara', color: 'cafe', timeAgo: '4 hours ago' },
];

const HomeContent = ({ favorites = [], setFavorites, compras = [], setCompras }) => {
    const [search, setSearch] = useState('');

    useEffect(() => {
    console.log('favorites en HomeContent:', favorites, 'Tipo:', typeof favorites);
    if (!Array.isArray(favorites)) {
      console.error('favorites no es un arreglo en HomeContent:', favorites);
      setFavorites([]);
    }
  }, [favorites, setFavorites]);

    const filteredProducts = products.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase()) ||
        item.marca.toLowerCase().includes(search.toLowerCase()) ||
        item.color.toLowerCase().includes(search.toLowerCase())
    );

    const toggleFavorite = (product) => {
      const safeFavorites = Array.isArray(favorites) ? favorites : [];
    if (!product || !product.id) {
      console.error('Producto inválido o id faltante:', product);
      return;
    }
    console.log('toggle favorite, safeFavorites', safeFavorites, 'product:', product)
    if (safeFavorites.some(fav => fav.id === product.id)) {
      setFavorites(safeFavorites.filter(fav => fav.id !== product.id));
    } else {
      setFavorites([...safeFavorites, product]);
    }
  };

  const toggleCompra = (product) => {
  const safeCompras = Array.isArray(compras) ? compras : [];
  if (!product || !product.id) return;

  if (safeCompras.some(item => item.id === product.id)) {
    setCompras(safeCompras.filter(item => item.id !== product.id));
  } else {
    setCompras([...safeCompras, product]);
  }
};


    const handleCategoryPress = (categoryName) => {
        setSearch(categoryName);
    };


    return (
        <View style={styles.container}>
            <HeaderComponent />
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
                        isInCart={compras.some(p => p.id === item.id)}
                        onAddCompra={() => toggleCompra(item)}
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
        backgroundColor: '#ffffffff'
    },
    search: {
        backgroundColor: '#ffffffff',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        margin: 10,
        fontSize: 16,
        borderWidth: 1,
        borderColor: 'rgba(33, 34, 39, 0.2)',
    },
    categoryScroll: {},
    categoryContainer: {
        paddingHorizontal: 10,
        paddingVertical: 0,

    },
    newsTitle: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#000000ff',
        marginLeft: 20,
        marginTop: -750,
    },
    productList: {
        flex: 1
    },
    productContainer: {
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
});

export default HomeContent;