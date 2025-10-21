// screens/HomeScreen.js
import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Fashion Luxe</Text>
      <Text style={styles.subtitle}>Explore Your Trend Destination</Text>

      <View style={styles.grid}>
        <TouchableOpacity onPress={() => navigation.navigate('Summer')}>
          <LinearGradient
            colors={['#ff9a9e', '#fad0c4']}
            style={styles.card}
          >
            <Image source={require('../assets/summer.png')} style={styles.img} />
            <Text style={styles.cardText}>Summer Collection</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Winter')}>
          <LinearGradient
            colors={['#a18cd1', '#fbc2eb']}
            style={styles.card}
          >
            <Image source={require('../assets/winter.png')} style={styles.img} />
            <Text style={styles.cardText}>Winter Collection</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Perfumes')}>
          <LinearGradient
            colors={['#f6d365', '#fda085']}
            style={styles.card}
          >
            <Image source={require('../assets/perfume.png')} style={styles.img} />
            <Text style={styles.cardText}>Perfumes</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Sale')}>
          <LinearGradient
            colors={['#ffecd2', '#fcb69f']}
            style={styles.card}
          >
            <Image source={require('../assets/sale.png')} style={styles.img} />
            <Text style={styles.cardText}>Sale Items</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdf6f9',
    paddingVertical: 25,
  },
  title: {
    fontSize: 38,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#d81b60',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    color: '#555',
    marginBottom: 30,
    fontStyle: 'italic',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center', // center cards vertically
  },
  card: {
    borderRadius: 30,
    margin: 12,
    padding: 25,
    width: 200, // fixed width for consistency
    height: 260, // fixed height for consistency
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    transition: 'all 0.3s',
  },
  img: {
    width: 140,
    height: 140,
    resizeMode: 'contain',
    marginBottom: 15,
  },
  cardText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
});
