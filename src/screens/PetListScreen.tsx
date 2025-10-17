import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { ActivityIndicator, FAB } from 'react-native-paper';
import { petAPI } from '../services/api';
import PetCard from '../components/PetCard';

interface Pet {
  id: string;
  name: string;
  type: string;
  breed: string;
  age: string;
  image: string;
}

export default function PetListScreen({ navigation }: any) {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPets = async () => {
  console.log('Loading pets...');
  try {
    const response = await petAPI.getAll();
    console.log('Pets loaded:', response.data);
    setPets(response.data);
  } catch (error) {
    console.error('Error loading pets:', error);
    Alert.alert('Error', 'No se pudieron cargar las mascotas');
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    loadPets();
  }, []);

  const deletePet = async (id: string) => {
    Alert.alert(
      'Eliminar Mascota',
      '¿Estás seguro de eliminar esta mascota?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await petAPI.delete(id);
              loadPets(); // Recargar la lista
            } catch (error) {
              Alert.alert('Error', 'No se pudo eliminar la mascota');
            }
          },
        },
      ]
    );
  };

  const handleViewDetail = (pet: Pet) => {
    navigation.navigate('PetDetail', { pet });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={pets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PetCard 
            pet={item} 
            onViewDetail={handleViewDetail}
            onDelete={deletePet}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
      
      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => navigation.navigate('AddPet')}
        color="white"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: 16,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6200ee',
  },
});