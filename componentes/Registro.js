import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/firebaseConfig';
import { useNavigation } from '@react-navigation/native';

export default function Registro() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [fecha, setFecha] = useState('');
  const [telefono, setTelefono] = useState('');
  const [cargando, setCargando] = useState(false);
  const navigation = useNavigation();

  const handleRegistro = async () => {
    setCargando(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, correo, contrasena);
      const user = userCredential.user;
      await setDoc(doc(db, 'usuarios', user.uid), {
        uid: user.uid,
        nombre,
        correo,
        fecha,
        telefono,
        ganados: 0,
        perdidos: 0
      });
      navigation.navigate('Login');
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
        
        <Text style={styles.titulo}>Crear Cuenta</Text>
        <Text style={styles.subtitulo}>Únete a la mejor comunidad de anime</Text>

        <View style={styles.form}>
          {[
            { placeholder: 'Nombre completo', value: nombre, setter: setNombre },
            { placeholder: 'Correo electrónico', value: correo, setter: setCorreo, type: 'email-address' },
            { placeholder: 'Contraseña', value: contrasena, setter: setContrasena, secure: true },
            { placeholder: 'Fecha de nacimiento (DD/MM/AAAA)', value: fecha, setter: setFecha },
            { placeholder: 'Teléfono', value: telefono, setter: setTelefono, type: 'phone-pad' },
          ].map((field, index) => (
            <TextInput 
              key={index}
              style={styles.input}
              placeholder={field.placeholder}
              placeholderTextColor="#444"
              value={field.value}
              onChangeText={field.setter}
              secureTextEntry={field.secure}
              keyboardType={field.type || 'default'}
              selectionColor="#FF8C00"
            />
          ))}
        </View>

        <TouchableOpacity style={styles.boton} onPress={handleRegistro} disabled={cargando}>
          {cargando ? <ActivityIndicator color="#000" /> : <Text style={styles.textoBoton}>REGISTRARSE</Text>}
        </TouchableOpacity>

        <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.textoLink}>¿Ya tienes cuenta? Inicia sesión</Text>
        </TouchableOpacity>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  content: { flex: 1, paddingHorizontal: 24, justifyContent: 'center' },
  titulo: { fontSize: 36, fontWeight: '900', color: '#FFF', marginBottom: 8 },
  subtitulo: { fontSize: 14, color: '#666', marginBottom: 30 },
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