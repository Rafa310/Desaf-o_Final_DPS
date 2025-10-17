import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Button, TextInput, Card, Title, Avatar } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { petAPI } from '../services/api';
import { schedulePushNotification } from '../services/notifications';
import { getRandomPetImage } from '../constants/PetImages';

export default function AddPetScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [image, setImage] = useState<any>(getRandomPetImage());
  const [loading, setLoading] = useState(false);

  const pickImage = async (useCamera: boolean) => {
    try {
      // Solicitar permisos
      let permissionResult;
      if (useCamera) {
        permissionResult = await ImagePicker.requestCameraPermissionsAsync();
        if (!permissionResult.granted) {
          Alert.alert('Permisos requeridos', 'Se necesitan permisos de cámara para tomar fotos');
          return;
        }
      } else {
        permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permissionResult.granted) {
          Alert.alert('Permisos requeridos', 'Se necesitan permisos para acceder a la galería');
          return;
        }
      }

      const result = useCamera
        ? await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
          })
        : await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
          });

      if (!result.canceled && result.assets[0].uri) {
        setImage({ uri: result.assets[0].uri });
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo acceder a la cámara o galería');
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !type.trim()) {
      Alert.alert('Error', 'Nombre y tipo son obligatorios');
      return;
    }

    setLoading(true);

    try {
      const petData = {
        name: name.trim(),
        type: type.trim(),
        breed: breed.trim(),
        age: age.trim(),
        image: image, // Usa la imagen seleccionada o la aleatoria
        createdAt: new Date().toISOString(),
      };

      console.log('Saving pet:', petData);
      await petAPI.create(petData);
      
      // Notificación local
      await schedulePushNotification(
        'Mascota Agregada 🐾',
        `${petData.name} ha sido registrado exitosamente!`
      );

      Alert.alert(
        '¡Éxito!', 
        'Mascota agregada correctamente',
        [{ text: 'OK', onPress: () => navigation.navigate('PetList') }]
      );
      
    } catch (error) {
      console.error('Error saving pet:', error);
      Alert.alert('Error', 'No se pudo guardar la mascota');
    } finally {
      setLoading(false);
    }
  };

  const useRandomImage = () => {
    setImage(getRandomPetImage());
    Alert.alert('Imagen cambiada', 'Se asignó una imagen aleatoria');
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Agregar Nueva Mascota</Title>
          
          {/* Selector de imagen */}
          <View style={styles.imageSection}>
            <Avatar.Image 
              size={140} 
              source={image} 
              style={styles.avatar}
            />
            <View style={styles.imageButtons}>
              <Button 
                mode="outlined" 
                onPress={() => pickImage(true)}
                style={styles.imageButton}
                icon="camera"
                disabled={loading}
              >
                Cámara
              </Button>
              <Button 
                mode="outlined" 
                onPress={() => pickImage(false)}
                style={styles.imageButton}
                icon="image"
                disabled={loading}
              >
                Galería
              </Button>
              <Button 
                mode="outlined" 
                onPress={useRandomImage}
                style={styles.imageButton}
                icon="shuffle"
                disabled={loading}
              >
                Aleatoria
              </Button>
            </View>
          </View>

          {/* Formulario */}
          <TextInput
            label="Nombre *"
            value={name}
            onChangeText={setName}
            style={styles.input}
            mode="outlined"
            disabled={loading}
          />
          <TextInput
            label="Tipo *"
            value={type}
            onChangeText={setType}
            style={styles.input}
            mode="outlined"
            placeholder="Perro, Gato, Hamster, etc."
            disabled={loading}
          />
          <TextInput
            label="Raza"
            value={breed}
            onChangeText={setBreed}
            style={styles.input}
            mode="outlined"
            disabled={loading}
          />
          <TextInput
            label="Edad (años)"
            value={age}
            onChangeText={setAge}
            style={styles.input}
            mode="outlined"
            keyboardType="numeric"
            disabled={loading}
          />
        </Card.Content>
        
        <Card.Actions style={styles.actions}>
          <Button 
            mode="contained" 
            onPress={handleSave}
            style={styles.saveButton}
            loading={loading}
            disabled={loading || !name.trim() || !type.trim()}
            icon="content-save"
          >
            Guardar Mascota
          </Button>
        </Card.Actions>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  card: {
    elevation: 6,
    borderRadius: 16,
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 24,
    color: '#6200ee',
  },
  imageSection: {
    alignItems: 'center',
    marginBottom: 24,
    padding: 16,
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
  },
  avatar: {
    marginBottom: 16,
    backgroundColor: '#e0e0e0',
  },
  imageButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 8,
  },
  imageButton: {
    flex: 1,
  },
  input: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  actions: {
    justifyContent: 'center',
    padding: 16,
  },
  saveButton: {
    width: '100%',
    backgroundColor: '#6200ee',
  },
});