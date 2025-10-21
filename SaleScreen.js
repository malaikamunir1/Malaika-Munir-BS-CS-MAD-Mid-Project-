// screens/SaleScreen.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function SaleScreen() {
  const saleItems = [
    {
      id: 1,
      name: 'Blossom Perfume',
      originalPrice: 'PKR 7,000',
      salePrice: 'PKR 5,500',
      discount: '20% OFF',
      image: require('../assets/sale1.png'),
    },
    {
      id: 2,
      name: 'Iconic Dress',
      originalPrice: 'PKR 4,500',
      salePrice: 'PKR 3,600',
      discount: '20% OFF',
      image: require('../assets/sale2.png'),
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Sale Items</Text>
      <Text style={styles.subtitle}>Grab these exclusive deals now!</Text>

      <View style={styles.grid}>
        {saleItems.map(item => (
          <View key={item.id} style={styles.card}>
            <LinearGradient
              colors={['#fff3e6', '#ffcc99']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.imageWrapper}
            >
              <Image source={item.image} style={styles.image} />
            </LinearGradient>

            <View style={styles.textSection}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.discount}>{item.discount}</Text>
              <Text style={styles.price}>{item.salePrice}</Text>
              <Text style={styles.originalPrice}>{item.originalPrice}</Text>
            </View>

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
    aspectRatio: 1, // keeps image area square
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    overflow: 'hidden',
  },
  image: {
    width: '80%',
    height: '80%',
    resizeMode: 'contain',
  },
  textSection: {
    alignItems: 'center',
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontStyle: 'italic',
    fontWeight: '700',
    marginBottom: 4,
    color: '#d35400',
    textAlign: 'center',
  },
  discount: {
    fontSize: 14,
    color: '#e74c3c',
    fontWeight: '700',
    marginBottom: 4,
    textAlign: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#b34700',
    marginBottom: 2,
    textAlign: 'center',
  },
  originalPrice: {
    fontSize: 14,
    textDecorationLine: 'line-through',
    color: '#777',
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
    marginTop: 10, // keeps it separated from text
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
    textAlign: 'center',
  },
});
