import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, ActivityIndicator, SafeAreaView, TouchableOpacity } from 'react-native';

export default function Home() {
  const [data, setData] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch("https://api.jikan.moe/v4/top/anime")
      .then(res => res.json())
      .then(json => { setData(json.data); setCargando(false); })
      .catch(err => console.error(err));
  }, []);

  if (cargando) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#FF5733" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explora el Top</Text>
        <Text style={styles.subHeader}>Los animes mejor puntuados</Text>
      </View>
      
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.lista}>
          {data.map((anime) => (
            <TouchableOpacity key={anime.mal_id} style={styles.item} activeOpacity={0.7}>
              <View style={styles.imageContainer}>
                <Image source={{ uri: anime.images.jpg.large_image_url }} style={styles.imagen} />
                <View style={styles.rankBadge}>
                  <Text style={styles.rankText}>#{anime.rank}</Text>
                </View>
              </View>
              <View style={styles.info}>
                <Text style={styles.titulo} numberOfLines={2}>{anime.title}</Text>
                <Text style={styles.score}>⭐ {anime.score}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0B0B' },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0B0B0B' },
  header: { padding: 25, paddingTop: 10 },
  headerTitle: { fontSize: 32, fontWeight: '800', color: '#FFFFFF', letterSpacing: -1 },
  subHeader: { fontSize: 16, color: '#888', marginTop: 5 },
  lista: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', padding: 15 },
  item: {
    width: '47%',
    marginBottom: 20,
    backgroundColor: '#181818',
    borderRadius: 16,
    padding: 8,
  },
  imageContainer: { position: 'relative' },
  imagen: { width: '100%', height: 200, borderRadius: 12 },
  rankBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255, 87, 51, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  rankText: { color: '#FFF', fontWeight: 'bold', fontSize: 12 },
  info: { padding: 8, gap: 4 },
  titulo: { color: '#FFF', fontWeight: '600', fontSize: 14, height: 40 },
  score: { color: '#FFD700', fontSize: 12, fontWeight: '700' },
});