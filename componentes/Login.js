import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';
import { useNavigation } from '@react-navigation/native';

export default function Login() {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const navigation = useNavigation();

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, correo, contrasena);
    } catch (error) {
      alert('Error de inicio: ' + error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
        
        <View style={styles.header}>
          <Text style={styles.titulo}>Bienvenido</Text>
          <Text style={styles.subtitulo}>Inicia sesión para ver tu top anime</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            placeholder="Correo electrónico"
            placeholderTextColor="#444"
            value={correo}
            onChangeText={setCorreo}
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
            selectionColor="#FF8C00"
          />
          <TextInput
            placeholder="Contraseña"
            placeholderTextColor="#444"
            value={contrasena}
            onChangeText={setContrasena}
            style={styles.input}
            secureTextEntry
            selectionColor="#FF8C00"
          />
        </View>

        <TouchableOpacity style={styles.boton} onPress={handleLogin} activeOpacity={0.8}>
          <Text style={styles.textoBoton}>INICIAR SESIÓN</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('Registro')}>
          <Text style={styles.textoLink}>¿No tienes cuenta? Regístrate aquí</Text>
        </TouchableOpacity>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  content: { flex: 1, paddingHorizontal: 24, justifyContent: 'center' },
  header: { marginBottom: 40 },
  titulo: { fontSize: 36, fontWeight: '900', color: '#FFF', marginBottom: 8 },
  subtitulo: { fontSize: 14, color: '#666' },
  form: { gap: 16 },
  input: {
    backgroundColor: '#0F0F0F',
    borderBottomWidth: 1,
    borderBottomColor: '#222',
    paddingVertical: 12,
    color: '#FFF',
    fontSize: 16,
  },
  boton: {
    marginTop: 40,
    backgroundColor: '#FF8C00',
    paddingVertical: 16,
    borderRadius: 4,
    alignItems: 'center',
  },
  textoBoton: { color: '#000', fontWeight: '900', fontSize: 14, letterSpacing: 1.5 },
  link: { marginTop: 20, alignItems: 'center' },
  textoLink: { color: '#FF8C00', fontWeight: '600', fontSize: 14 },
});