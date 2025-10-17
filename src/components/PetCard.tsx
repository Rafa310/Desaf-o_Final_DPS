import React from 'react';
import { StyleSheet, Image } from 'react-native';
import { Card, Title, Paragraph, Button } from 'react-native-paper';

interface Pet {
  id: string;
  name: string;
  type: string;
  breed: string;
  age: string;
  image: any;
}

interface PetCardProps {
  pet: Pet;
  onViewDetail: (pet: Pet) => void;
  onDelete: (id: string) => void;
}

export default function PetCard({ pet, onViewDetail, onDelete }: PetCardProps) {
  return (
    <Card style={styles.card}>
      <Card.Content style={styles.imageContainer}>
        <Image 
          source={pet.image} 
          style={styles.image}
          resizeMode="cover"
        />
      </Card.Content>
      <Card.Content style={styles.content}>
        <Title style={styles.name}>{pet.name}</Title>
        <Paragraph style={styles.details}>{pet.type}</Paragraph>
        <Paragraph style={styles.breed}>{pet.breed}</Paragraph>
        <Paragraph style={styles.age}>Edad: {pet.age} años</Paragraph>
      </Card.Content>
      <Card.Actions style={styles.actions}>
        <Button 
          onPress={() => onViewDetail(pet)} 
          mode="outlined"
          style={styles.button}
        >
          Ver Detalle
        </Button>
        <Button 
          onPress={() => onDelete(pet.id)} 
          textColor="#ff4444"
          style={styles.button}
        >
          Eliminar
        </Button>
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    elevation: 4,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'white',
  },
  imageContainer: {
    padding: 0,
  },
  image: {
    width: '100%',
    height: 200,
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  details: {
    fontSize: 16,
    color: '#6200ee',
    fontWeight: '500',
    marginBottom: 2,
  },
  breed: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  age: {
    fontSize: 14,
    color: '#888',
  },
  actions: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
  },
});