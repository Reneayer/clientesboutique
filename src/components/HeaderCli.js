import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const HeaderComponent = () => {
  return (
    <View style={styles.HeaderComponent}>
      <View style={styles.logoMainContainer}>
        <View style={styles.mainTextContainer}>
          <Text style={styles.mainText}>boutique morales</Text>
        </View>
        
        {/* Subtítulo */}
        <View style={styles.subTextContainer}>
          <Text style={styles.subText}>Tu estilo, nuestra moda</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  HeaderComponent: {
    backgroundColor: '#fff',
    paddingVertical: 5,
    paddingHorizontal: 100,
    marginTop: 50,
    alignSelf: 'center',
    borderRadius: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(33, 34, 39, 0.1)',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    maxWidth: '95%',
  },
  logoMainContainer: {
    alignItems: 'center',
  },
  logoImage: {
    width: 160, // ← MÁS GRANDE
    height: 160, // ← MÁS GRANDE
    marginBottom: 20,
  },
  mainTextContainer: {
    marginBottom: 10,
  },
  mainText: {
    fontSize: 34, // ← MÁS GRANDE
    fontWeight: '900',
    color: '#1C1C1E',
    textAlign: 'center',
    letterSpacing: 0.8,
    fontStyle: 'italic',
    lineHeight: 38,
  },
  subTextContainer: {
    paddingHorizontal: 25,
  },
  subText: {
    fontSize: 15, // ← MÁS GRANDE
    color: '#666',
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 20,
  },
});

export default HeaderComponent;