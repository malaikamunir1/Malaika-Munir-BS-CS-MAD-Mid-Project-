// screens/MenPerfume.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function MenPerfume() {
  const perfumes = [
    { id: 1, name: 'Ocean Breeze', price: 'PKR 5,500', image: require('../assets/menperfume1.png') },
    { id: 2, name: 'Forest Musk', price: 'PKR 6,500', image: require('../assets/menperfume2.png') },
    { id: 3, name: 'Citrus Blaze', price: 'PKR 7,500', image: require('../assets/menperfume3.png') },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Men Perfume Collection</Text>
      <Text style={styles.subtitle}>Explore our exclusive fragrances</Text>

      <View style={styles.grid}>
        {perfumes.map(item => (
          <View key={item.id} style={styles.card}>
            <LinearGradient
              colors={['#fff0e6', '#ffcc99']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.imageWrapper}
            >
              <Image source={item.image} style={styles.image} />
            </LinearGradient>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price}</Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Add to Cart</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const cardSize = width * 0.45;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#fffaf0',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#e67e22',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#7f4e1e',
    marginBottom: 30,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '90%',
  },
  card: {
    width: cardSize,
    height: cardSize + 80,
    backgroundColor: '#fff',
    borderRadius: 20,
    margin: 10,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    shadowColor: '#ffcc99',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  imageWrapper: {
    width: '100%',
    height: cardSize - 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  image: {
    width: '80%',
    height: '80%',
    resizeMode: 'contain',
    borderRadius: 12,
  },
  name: {
    fontSize: 18,
    fontStyle: 'italic',
    fontWeight: '700',
    marginBottom: 4,
    color: '#d35400',
    textAlign: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#b34700',
    marginBottom: 10,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#f39c12',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    shadowColor: '#f39c12',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
    textAlign: 'center',
  },
});
