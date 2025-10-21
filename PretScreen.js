// screens/PretScreen.js
import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';

export default function PretScreen() {
  const pretItems = [
    { id: 1, name: 'Pret 1', price: '$80', image: require('../assets/pret1.png') },
    { id: 2, name: 'Pret 2', price: '$120', image: require('../assets/pret2.png') },
    { id: 3, name: 'Pret 3', price: '$100', image: require('../assets/pret3.png') },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Pret Collection</Text>
      {pretItems.map(item => (
        <View key={item.id} style={styles.card}>
          <Image source={item.image} style={styles.img} />
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>{item.price}</Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#e91e63', textAlign: 'center', marginBottom: 20 },
  card: { backgroundColor: '#f8f9fa', borderRadius: 12, padding: 15, marginBottom: 15, elevation: 3, alignItems: 'center' },
  img: { width: 150, height: 200, resizeMode: 'contain', marginBottom: 10 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  price: { fontSize: 16, color: '#777', marginBottom: 10 },
  button: { backgroundColor: '#e91e63', paddingVertical: 10, paddingHorizontal: 30, borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
