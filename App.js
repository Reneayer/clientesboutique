import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import LoginComponent from './src/components/Login';
import HomeContent from './src/components/Home';
import HeaderComponent from './src/components/Header';
import ProfileScreen from './src/components/Profile';
import { View, FlatList, Text } from 'react-native';
import Product from './src/components/producto';

const Stack = createStackNavigator();

export default function App() {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (product) => {
    if (favorites.some(fav => fav.id === product.id)) {
      setFavorites(favorites.filter(fav => fav.id !== product.id));
    } else {
      setFavorites([...favorites, product]);
    }
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login">
            {props => (
              <SafeAreaView style={{ flex: 1, backgroundColor: '#140e0eff' }}>
                <LoginComponent {...props} />
              </SafeAreaView>
            )}
          </Stack.Screen>
          <Stack.Screen name="Home">
            {props => (
              <SafeAreaView style={{ flex: 1, backgroundColor: '#140e0eff' }}>
                <View style={{ flex: 1 }}>
                  <HeaderComponent {...props} favorites={favorites} />
                  <HomeContent {...props} favorites={favorites} setFavorites={setFavorites} />
                </View>
              </SafeAreaView>
            )}
          </Stack.Screen>
          <Stack.Screen name="Favoritos">
            {props => (
              <SafeAreaView style={{ flex: 1, backgroundColor: '#140e0eff' }}>
                <View style={{ flex: 1 }}>
                  <HeaderComponent {...props} favorites={favorites} />
                  <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#fff', marginLeft: 10 }}>Favoritos</Text>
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
                    style={{ flex: 1 }}
                    contentContainerStyle={{ paddingBottom: 20, paddingHorizontal: 4, paddingTop: 0 }}
                  />
                </View>
              </SafeAreaView>
            )}
          </Stack.Screen>
          <Stack.Screen name="Profile">
            {props => (
              <SafeAreaView style={{ flex: 1, backgroundColor: '#140e0eff' }}>
                <ProfileScreen {...props} />
              </SafeAreaView>
            )}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}