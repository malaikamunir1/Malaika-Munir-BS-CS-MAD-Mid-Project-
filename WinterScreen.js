// screens/WinterScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function WinterScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Winter Collection</Text>
      <Text style={styles.subtitle}>Embrace the cozy elegance this season</Text>

      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => navigation.navigate('WinterPret')}
          style={styles.buttonWrapper}
        >
          <LinearGradient
            colors={['#ffd6e0', '#ff8fa3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Pret Collection</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('UnstichedWinter')}
          style={styles.buttonWrapper}
        >
          <LinearGradient
            colors={['#ffd6e0', '#ff8fa3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Unstitched Collection</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff4f8',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#d81b60',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#333333',
    marginBottom: 40,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
  },
  buttonWrapper: {
    width: width * 0.42,
    borderRadius: 20,
    shadowColor: '#ff8fa3',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  button: {
    paddingVertical: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
  },
});
