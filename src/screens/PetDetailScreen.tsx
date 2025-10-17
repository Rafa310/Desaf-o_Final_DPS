import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph, Avatar, Chip } from 'react-native-paper';

interface Pet {
  id: string;
  name: string;
  type: string;
  breed: string;
  age: string;
  image: string;
}

export default function PetDetailScreen({ route }: any) {
  const { pet }: { pet: Pet } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Cover source={{ uri: pet.image }} style={styles.cover} />
        <Card.Content style={styles.content}>
          <Title style={styles.title}>{pet.name}</Title>
          
          <View style={styles.chipsContainer}>
            <Chip icon="paw" style={styles.chip}>{pet.type}</Chip>
            <Chip icon="calendar" style={styles.chip}>{pet.age} años</Chip>
          </View>

          <Paragraph style={styles.label}>Raza:</Paragraph>
          <Paragraph style={styles.value}>{pet.breed || 'No especificada'}</Paragraph>

          <Paragraph style={styles.label}>ID de registro:</Paragraph>
          <Paragraph style={styles.value}>{pet.id}</Paragraph>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    margin: 16,
    elevation: 4,
    borderRadius: 12,
  },
  cover: {
    height: 250,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 16,
  },
  chipsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
    gap: 8,
  },
  chip: {
    marginHorizontal: 4,
  },
  label: {
    fontWeight: 'bold',
    marginTop: 12,
    color: '#666',
  },
  value: {
    fontSize: 16,
    marginBottom: 8,
  },
});