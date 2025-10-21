// screens/PerfumesScreen.js
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function PerfumesScreen({ navigation }) {
  const categories = [
    {
      id: 1,
      name: "Men's Collection",
      image: require('../assets/menperfume.png'),
      navigateTo: 'MenPerfume',
      colors: ['#ffe5b4', '#ffb84d'], // Light orangish gradient
    },
    {
      id: 2,
      name: "Women's Collection",
      image: require('../assets/womenperfume.png'),
      navigateTo: 'WomenPerfume',
      colors: ['#ffe6cc', '#ff9933'], // Slightly darker orangish gradient
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Perfumes Collection</Text>
      <Text style={styles.subtitle}>Explore our premium fragrances</Text>

      <View style={styles.grid}>
        {categories.map(category => (
          <TouchableOpacity
            key={category.id}
            style={styles.cardWrapper}
            onPress={() => navigation.navigate(category.navigateTo)}
          >
            <LinearGradient
              colors={category.colors}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.card}
            >
              <Image source={category.image} style={styles.image} />
              <Text style={styles.cardText}>{category.name}</Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const cardSize = width * 0.42;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#fffaf0',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#d85c1a',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    fontStyle: 'italic',
    color: '#555',
    textAlign: 'center',
    marginBottom: 30,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '90%',
  },
  cardWrapper: {
    width: cardSize,
    margin: 10,
    borderRadius: 20,
    shadowColor: '#ffb84d',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  card: {
    width: '100%',
    height: cardSize,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
  },
  image: {
    width: '60%',
    height: '60%',
    resizeMode: 'contain',
    borderRadius: 10,
    marginBottom: 10,
  },
  cardText: {
    fontSize: 20,           // slightly bigger
    fontWeight: '700',
    fontStyle: 'italic',
    color: '#5a2e00',       // darker orangish-brown for contrast
    textAlign: 'center',
  },
});
