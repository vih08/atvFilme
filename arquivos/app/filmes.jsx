import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, ActivityIndicator } from 'react-native';

export default function Filmes() {
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://www.fabiooliveira.cloud/api_aula/filmes/', {
      headers: {
        "Content-Type": "application/json",
        Authorization: 'a8ea3f9c1e47b2d89f0d41b7f3c2d0c6'
      }
    })
      .then(response => response.json())
      .then(data => {
        console.log('Retorno da API:', data);
        setFilmes(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Erro ao buscar filmes:', error);
        setLoading(false);
      });
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>🎬 Lista de Filmes</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#fff" />
      ) : (
        filmes.map((filme, index) => (
          <View key={index} style={styles.card}>
            {filme.linkPoster && (
  <Image source={{ uri: filme.linkPoster }} style={styles.imagem} />
)}
            <Text style={styles.titulo}>{filme.titulo}</Text>
            <Text style={styles.franquia}>Franquia: {filme.franquia}</Text>
            <Text style={styles.valorArrecadacao}>Bilheteria: {filme.valorArrecadacao}</Text>
            <Text style={styles.anoLancamento}>Ano: {filme.anoLancamento}</Text>
            <Text style={styles.orcamento}>Orçamento: {filme.orcamento}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#a11e1e'
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    borderLeftWidth: 5,
    borderLeftColor: '#a11e1e'
  },
  imagem: {
    width: '10%',
    height: 200,
    borderRadius: 8,
    marginBottom: 10
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333'
  },
  genero: {
    fontSize: 16,
    color: '#666'
  },
  ano: {
    fontSize: 16,
    color: '#666'
  },
  bilheteria: {
    fontSize: 16,
    color: '#a11e1e'
  }
});
