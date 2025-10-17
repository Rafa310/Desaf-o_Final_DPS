import { samplePets } from '../data/samplePets';

// Datos en memoria (simula base de datos)
let petsDB = [...samplePets];

export const petAPI = {
  getAll: async () => {
    console.log('Getting all pets:', petsDB.length);
    return { data: petsDB };
  },
  
  getById: async (id: string) => {
    const pet = petsDB.find(p => p.id === id);
    console.log('Getting pet by ID:', id, pet);
    return { data: pet };
  },
  
  create: async (data: any) => {
    const newPet = {
      ...data,
      id: Date.now().toString(), // ID único basado en tiempo
    };
    petsDB.push(newPet);
    console.log('Created new pet:', newPet);
    console.log('Total pets now:', petsDB.length);
    return { data: newPet };
  },
  
  update: async (id: string, data: any) => {
    const index = petsDB.findIndex(pet => pet.id === id);
    if (index !== -1) {
      petsDB[index] = { ...petsDB[index], ...data };
      console.log('Updated pet:', petsDB[index]);
      return { data: petsDB[index] };
    }
    throw new Error('Pet not found');
  },
  
  delete: async (id: string) => {
    const index = petsDB.findIndex(pet => pet.id === id);
    if (index !== -1) {
      const deleted = petsDB.splice(index, 1);
      console.log('Deleted pet:', deleted[0]);
      console.log('Total pets now:', petsDB.length);
      return { data: {} };
    }
    throw new Error('Pet not found');
  },
};