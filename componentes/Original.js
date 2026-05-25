import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Image, SafeAreaView } from 'react-native';

export default function DueloGeneros() {
  const [targetGenre, setTargetGenre] = useState('');
  const [currentAnime, setCurrentAnime] = useState(null);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState('');

  const generosPosibles = [
    'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 
    'Mystery', 'Psychological', 'Romance', 'Sci-Fi', 'Slice of Life', 'Supernatural'
  ];

  const cambiarGenero = () => {
    let nuevoGenero = targetGenre;
    while (nuevoGenero === targetGenre) {
        nuevoGenero = generosPosibles[Math.floor(Math.random() * generosPosibles.length)];
    }
    setTargetGenre(nuevoGenero);
  };

  const obtenerNuevoAnime = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api.jikan.moe/v4/top/anime?limit=25");
      const json = await res.json();
      const randomAnime = json.data[Math.floor(Math.random() * json.data.length)];
      setCurrentAnime(randomAnime);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const iniciarJuego = () => {
    setTargetGenre(generosPosibles[Math.floor(Math.random() * generosPosibles.length)]);
    setLives(3);
    setScore(0);
    setFeedback('');
    obtenerNuevoAnime();
  };

  useEffect(() => { iniciarJuego(); }, []);

  const verificarRespuesta = (esDelGenero) => {
    const tieneGenero = currentAnime.genres.some(g => g.name === targetGenre);
    
    if (esDelGenero === tieneGenero) {
      setScore(score + 1);
      setFeedback(`¡Correcto! ${currentAnime.title} ${tieneGenero ? 'sí' : 'no'} es de género ${targetGenre}.`);
    } else {
      const nuevasVidas = lives - 1;
      setLives(nuevasVidas);
      setFeedback(`¡Error! ${currentAnime.title} ${tieneGenero ? 'sí' : 'no'} era de ${targetGenre}.`);
      
      if (nuevasVidas <= 0) {
        setFeedback(`Juego Terminado. Puntaje final: ${score}`);
        setTimeout(() => iniciarJuego(), 2000);
        return;
      }
    }
    cambiarGenero();
    obtenerNuevoAnime();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Duelo de Géneros</Text>
      
      <View style={styles.statusPanel}>
        <Text style={styles.stats}>Puntaje: <Text style={styles.highlight}>{score}</Text></Text>
        <Text style={styles.stats}>Vidas: <Text style={styles.lives}>{Array(lives).fill('❤️').join(' ')}</Text></Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#FF5733" style={{marginTop: 50}} />
      ) : (
        <View style={styles.card}>
          <Text style={styles.question}>¿Es de género <Text style={styles.genreHighlight}>{targetGenre}</Text>?</Text>
          
          <Image source={{ uri: currentAnime.images.jpg.large_image_url }} style={styles.imagen} />
          <Text style={styles.animeName}>{currentAnime.title}</Text>
          
          <View style={styles.buttons}>
            <TouchableOpacity style={[styles.btn, styles.yesBtn]} onPress={() => verificarRespuesta(true)}>
              <Text style={styles.btnText}>SÍ</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.noBtn]} onPress={() => verificarRespuesta(false)}>
              <Text style={styles.btnText}>NO</Text>
            </TouchableOpacity>
          </View>
          
          {feedback !== '' && <Text style={styles.feedback}>{feedback}</Text>}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#050505', padding: 20 },
  headerTitle: { fontSize: 28, fontWeight: '900', color: '#FFF', textAlign: 'center', marginBottom: 20 },
  statusPanel: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, padding: 15, backgroundColor: '#181818', borderRadius: 12 },
  stats: { fontSize: 16, color: '#AAA', fontWeight: 'bold' },
  highlight: { color: '#FFD700' },
  lives: { color: '#FF4444' },
  card: { padding: 20, backgroundColor: '#121212', borderRadius: 20, alignItems: 'center', borderWidth: 1, borderColor: '#1F1F1F' },
  question: { fontSize: 18, color: '#FFF', marginBottom: 20, textAlign: 'center' },
  genreHighlight: { color: '#FF5733', fontWeight: 'bold', fontSize: 20 },
  imagen: { width: 200, height: 280, borderRadius: 15, marginBottom: 20 },
  animeName: { fontSize: 16, fontWeight: '600', color: '#FFF', textAlign: 'center', marginBottom: 20, paddingHorizontal: 10 },
  buttons: { flexDirection: 'row', gap: 15 },
  btn: { paddingVertical: 12, paddingHorizontal: 30, borderRadius: 12, alignItems: 'center' },
  yesBtn: { backgroundColor: '#2E7D32' },
  noBtn: { backgroundColor: '#C62828' },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  feedback: { marginTop: 20, fontSize: 14, fontStyle: 'italic', color: '#888', textAlign: 'center', paddingHorizontal: 10 }
});