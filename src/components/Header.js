import React, { useState } from 'react';
import { View, Image, StyleSheet, Modal, Pressable, Text, TouchableOpacity } from 'react-native'; // Asegurado que View esté importado
import { MaterialCommunityIcons } from '@expo/vector-icons';

const HeaderComponent = ({ navigation, favorites }) => {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.header}>
      <Image source={require('../imagenes/logo.png')} style={styles.logo} />
      <View style={styles.iconGroup}>
        <TouchableOpacity onPress={() => navigation.navigate('Favoritos', { favorites })}>
          <MaterialCommunityIcons name="cart-outline" size={24} color="#fff" style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <MaterialCommunityIcons name="cog-outline" size={24} color="#fff" style={styles.icon} />
        </TouchableOpacity>
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalView}>
          <Pressable style={styles.modalButton} onPress={() => {
            setModalVisible(false);
            navigation.navigate('Profile');
          }}>
            <Text style={styles.modalText}>Editar Perfil</Text>
          </Pressable>
          <Pressable style={styles.modalButton} onPress={() => {
            setModalVisible(false);
            navigation.navigate('Login');
          }}>
            <Text style={styles.modalText}>Cerrar Sesión</Text>
          </Pressable>
          <Pressable onPress={() => setModalVisible(false)}>
            <Text style={styles.modalClose}>Cancelar</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingTop: 10,
    paddingBottom: 5,
    backgroundColor: 'rgba(0, 0, 0, 0)',
  },
  logo: {
    width: 110,
    height: 50,
    marginLeft: -15,
    marginBottom:10
  },
  iconGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginLeft: 9,
    marginRight: 9,
  },
  modalView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(32, 20, 28, 0.28)',
  },
  modalButton: {
    backgroundColor: '#000000ff',
    padding: 15,
    margin: 10,
    borderRadius: 5,
    width: '80%',
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    color: '#ffffff',
  },
  modalClose: {
    color: '#ffffffff',
    marginTop: 20,
  },
});

export default HeaderComponent;