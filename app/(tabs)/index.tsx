import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Expo SDK Feature Demo</Text>
        <Text style={styles.subtitle}>structuredClone</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>What is structuredClone?</Text>
        <Text style={styles.cardText}>
          structuredClone is a built-in JavaScript function that creates a deep copy of an object.
          It can handle complex data types like Dates, Maps, Sets, and ArrayBuffers.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Why use it?</Text>
        <Text style={styles.cardText}>
          • Creates true copies (not references){'\n'}
          • Works with complex objects{'\n'}
          • Built into Expo (no extra packages needed){'\n'}
          • Available on all platforms
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#007AFF',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 5,
  },
  card: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#666',
  },
});