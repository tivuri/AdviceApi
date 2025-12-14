import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Advice } from './types/interface';
import { useState } from 'react';

export default function App() {
  const [post, setPost] = useState<Advice | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)


  const fetchAdvice = () => {
    setLoading(true)
    setError(null)
    fetch(`https://api.adviceslip.com/advice?timestamp=${Date.now()}`) // Date.now() oli tärkeä tässä koska advice slip tallettaa neuvon cacheen 24 tunniksi 
      .then(response => response.json()) // eikä uusi lautaudu ilman sitä
      .then(data => {
        // API palauttaa slip: id: number, advice: string
        setPost(data.slip)
      })
     .catch (error => {
        const errorMessage = error instanceof Error ? error.message : 'An error occurred'
        setError(errorMessage)
        console.error('Fetching error', error)
     })
     setLoading(false)
  }


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Press the button for advice</Text>
      <TouchableOpacity 
      onPress={fetchAdvice}
      style={styles.button}
      >
        <Text style={styles.buttonText}>Press here for advice</Text>
      </TouchableOpacity>

      {loading && ( /* lataus ympyrä jos latauksessa kestää */
        <ActivityIndicator 
        size='large'
        color='#0000ff'
        />
      )}

      {error && (
        <View style={styles.errorContainer}> {/* errorin handlaus */}
          <Text style={styles.errorText}>Error: {error}</Text>
        </View>
      )}

      {post && ( // ehdollinen renderöinti
        <View style={styles.adviceContainer}>
          <Text style={styles.adviceText}>{post.advice}</Text>
        </View>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%'
  },

  title: {
    marginTop: -280,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 240,
  },

  adviceContainer: {
    width: '90%',
    padding: 16,
    backgroundColor: '#f7f7f7',
    elevation: 8,
    marginTop: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  adviceText: {
    fontSize: 18,
    color: 'olive',
  },

  button: {
    elevation: 8,
    backgroundColor: '#009688',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 16
  },

  buttonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold'
  },

  errorContainer: {
    flex: 1,
    backgroundColor: '#ffff00',
    alignItems: 'center',
    justifyContent: 'center',
  },

  errorText: {
    color: 'red'
  }
});
