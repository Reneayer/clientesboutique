import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Entypo from '@expo/vector-icons/Entypo';
import HomeContent from './src/components/HomeCli';
import Favoritos from './src/components/FavoritosCli';
import ProfileScreen from './src/components/ProfileCli';
import { useEffect, useState } from 'react';
import Compras from './src/components/ComprasCli';

const Tab = createBottomTabNavigator();

function MyTabs() {
  const [favorites, setFavorites] = useState([]);
  const [compras, setCompras] = useState([]);

  useEffect(() => {
    console.log('Favoritos:', favorites);
    console.log('Compras:', compras);
  }, [favorites, compras]);

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarActiveTintColor: 'blue',
      }}
    >
      <Tab.Screen
        name="Home"
        options={{
          tabBarLabel: 'Inicio',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Entypo name="home" size={24} color="black" />
          ),
        }}
      >
        {props => <HomeContent {...props} favorites={favorites} setFavorites={setFavorites} compras={compras} setCompras={setCompras}
          />
        }
      </Tab.Screen>

      <Tab.Screen
        name="Favoritos"
        options={{
          tabBarLabel: 'Favoritos',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="favorite" size={24} color="black" />
          ),
        }}
      >
        {props => <Favoritos {...props} favorites={favorites} setFavorites={setFavorites} />}
      </Tab.Screen>

      <Tab.Screen
        name="Compras"
        options={{
          tabBarLabel: 'Compras',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="shopping-cart" size={24} color="black" />
          ),
        }}
      >
        {props => <Compras {...props} compras={compras} setCompras={setCompras} />}
      </Tab.Screen>

      <Tab.Screen
        name="Perfil"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="user" size={24} color="black" />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function Navegacion() {
  return (
    <NavigationContainer>
      <MyTabs />
    </NavigationContainer>
  );
}
