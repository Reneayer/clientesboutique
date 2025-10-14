import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginComponent = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.loginContainer}>
        <Image source={require('../imagenes/logo.png')} style={styles.logo} />
        <Text style={styles.title}>Inicia sesión en tu cuenta</Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#ccc"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          placeholderTextColor="#ccc"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <Button
          title="Iniciar Sesión"
          onPress={() => navigation.navigate('Home')}
          color="#373030ff"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#49304cff',
  },
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 0,
  },
  title: {
    color: '#fce4e4ff',
    fontSize: 20,
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#000000ff',
    color: '#ffffffff',
    width: '80%',
    padding: 12,
    marginBottom: 15,
    borderRadius: 5,
  },
});

export default LoginComponent;