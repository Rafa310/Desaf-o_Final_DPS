export const petImages = {
  mascota1: require('../../assets/images/mascota1.png'),
  mascota2: require('../../assets/images/mascota2.png'),
  mascota3: require('../../assets/images/mascota3.png'),
  mascota4: require('../../assets/images/mascota4.png'),
  mascota5: require('../../assets/images/mascota5.png'),
};

export const getRandomPetImage = () => {
  const images = Object.values(petImages);
  return images[Math.floor(Math.random() * images.length)];
};