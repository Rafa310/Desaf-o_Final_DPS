import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { Button, Card, Title, Paragraph, Avatar } from 'react-native-paper';
import { samplePets } from '../data/samplePets';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }: any) {
  const [currentPetIndex, setCurrentPetIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPetIndex((prevIndex) => 
        prevIndex === samplePets.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // Cambia cada 3 segundos

    return () => clearInterval(interval);
  }, []);

  const currentPet = samplePets[currentPetIndex];

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>PetCare+</Title>
          <Paragraph style={styles.subtitle}>
            Cuida y registra a tus mascotas de forma elegante
          </Paragraph>
        </Card.Content>

        {/* Carrusel de mascotas */}
        <View style={styles.carousel}>
          <Avatar.Image 
            size={200} 
            source={currentPet.image} 
            style={styles.carouselImage}
          />
          <Title style={styles.petName}>{currentPet.name}</Title>
          <Paragraph style={styles.petDetails}>
            {currentPet.type} • {currentPet.breed} • {currentPet.age} años
          </Paragraph>
          
          {/* Indicadores del carrusel */}
          <View style={styles.indicators}>
            {samplePets.map((_, index) => (
              <View 
                key={index} 
                style={[
                  styles.indicator,
                  index === currentPetIndex && styles.indicatorActive
                ]} 
              />
            ))}
          </View>
        </View>

        <Card.Actions style={styles.actions}>
          <Button
            mode="contained"
            onPress={() => navigation.navigate('PetList')}
            style={styles.button}
            icon="format-list-bulleted"
          >
            Ver Todas las Mascotas
          </Button>
          <Button
            mode="outlined"
            onPress={() => navigation.navigate('AddPet')}
            style={styles.button}
            icon="plus"
          >
            Agregar Mascota
          </Button>
        </Card.Actions>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  card: {
    elevation: 8,
    borderRadius: 20,
    overflow: 'hidden',
  },
  title: {
    fontSize: 32,
    textAlign: 'center',
    marginBottom: 8,
    color: '#6200ee',
    fontWeight: 'bold',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 24,
    fontSize: 16,
    color: '#666',
  },
  carousel: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f8f8',
    margin: 16,
    borderRadius: 16,
  },
  carouselImage: {
    marginBottom: 16,
    elevation: 4,
  },
  petName: {
    fontSize: 24,
    marginBottom: 8,
  },
  petDetails: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 16,
  },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 4,
  },
  indicatorActive: {
    backgroundColor: '#6200ee',
  },
  actions: {
    justifyContent: 'space-between',
    padding: 20,
    gap: 12,
  },
  button: {
    flex: 1,
  },
});