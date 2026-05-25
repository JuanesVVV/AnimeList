import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { auth, db } from '../firebase/firebaseConfig';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

export default function Perfil() {
  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [telefono, setTelefono] = useState('');
  const [cargando, setCargando] = useState(true);

  const uid = auth.currentUser?.uid;

  useEffect(() => {
    if (!uid) return;
    const traerDatos = async () => {
      const docRef = doc(db, 'usuarios', uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setNombre(data.nombre || '');
        setFecha(data.fecha || '');
        setTelefono(data.telefono || '');
      }
      setCargando(false);
    };
    traerDatos();
  }, [uid]);

  const actualizarDatos = async () => {
    try {
      const docRef = doc(db, 'usuarios', uid);
      await updateDoc(docRef, { nombre, fecha, telefono });
      // Aquí podrías usar una librería de Toast para no interrumpir con un alert nativo
    } catch (error) {
      console.error(error);
    }
  };

  if (cargando) return <ActivityIndicator size="large" color="#FF8C00" style={styles.loader} />;

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
        
        <View style={styles.header}>
          <Text style={styles.title}>Perfil</Text>
          <Text style={styles.subtitle}>Gestiona tu cuenta y suscripción</Text>
        </View>

        <View style={styles.formSection}>
          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>NOMBRE DE USUARIO</Text>
            <TextInput style={styles.input} value={nombre} onChangeText={setNombre} selectionColor="#FF8C00" />
          </View>
          
          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>FECHA DE NACIMIENTO</Text>
            <TextInput style={styles.input} value={fecha} onChangeText={setFecha} placeholder="DD/MM/AAAA" placeholderTextColor="#333" selectionColor="#FF8C00" />
          </View>
          
          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>TELÉFONO</Text>
            <TextInput style={styles.input} value={telefono} onChangeText={setTelefono} keyboardType="phone-pad" selectionColor="#FF8C00" />
          </View>
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={actualizarDatos} activeOpacity={0.8}>
          <Text style={styles.saveButtonText}>ACTUALIZAR PERFIL</Text>
        </TouchableOpacity>
        
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  content: { flex: 1, paddingHorizontal: 24, justifyContent: 'center' },
  loader: { flex: 1, backgroundColor: '#000', justifyContent: 'center' },
  header: { marginBottom: 40 },
  title: { fontSize: 40, fontWeight: '900', color: '#FFF', letterSpacing: -1 },
  subtitle: { fontSize: 16, color: '#666', marginTop: 8 },
  formSection: { gap: 24 },
  fieldWrapper: { borderBottomWidth: 1, borderBottomColor: '#222', paddingBottom: 8 },
  label: { color: '#FF8C00', fontSize: 10, fontWeight: '800', letterSpacing: 1.5, marginBottom: 8 },
  input: {
    color: '#FFF',
    fontSize: 18,
    paddingVertical: 4,
    fontWeight: '500',
  },
  saveButton: {
    marginTop: 50,
    backgroundColor: '#FF8C00',
    paddingVertical: 16,
    borderRadius: 4, // Estilo más angular, menos "burbuja"
    alignItems: 'center',
  },
  saveButtonText: { color: '#000', fontWeight: '900', fontSize: 13, letterSpacing: 2 },
});