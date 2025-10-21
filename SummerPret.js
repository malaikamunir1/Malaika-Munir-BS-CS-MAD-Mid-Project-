// screens/SummerPret.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function SummerPret() {
  const items = [
    { id: 1, name: 'Summer Pret 1', price: 'PKR 5,500', image: require('../assets/summerpret1.png') },
    { id: 2, name: 'Summer Pret 2', price: 'PKR 6,200', image: require('../assets/summerpret2.png') },
    { id: 3, name: 'Summer Pret 3', price: 'PKR 7,000', image: require('../assets/summerpret3.png') },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Summer Pret Collection</Text>
      <View style={styles.grid}>
        {items.map(item => (
          <View key={item.id} style={styles.card}>
            <LinearGradient
              colors={['#ffd2dc', '#ff97a5']}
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
    justifyContent: 'center', // center vertically
    alignItems: 'center',     // center horizontally
    paddingVertical: 20,
    backgroundColor: '#fff7f9',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#d81b60',
    marginBottom: 30,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center', // center horizontally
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
    shadowColor: '#d81b60',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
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
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    color: '#333',
    textAlign: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold', // bold price
    color: '#555',
    marginBottom: 10,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#d81b60',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    shadowColor: '#d81b60',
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
