import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // Necesario para el login/registro
import { getFirestore } from "firebase/firestore"; // Necesario para guardar datos

const firebaseConfig = {
  apiKey: "AIzaSyBQe9IRxvXzmPns1-8Cgs6V8bruqGQBhv8",
  authDomain: "animelist-f52a8.firebaseapp.com",
  projectId: "animelist-f52a8",
  storageBucket: "animelist-f52a8.firebasestorage.app",
  messagingSenderId: "1025019581122",
  appId: "1:1025019581122:web:7766c9cecd7b7cc1a6615b",
  measurementId: "G-KKZZ037WG1"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar y EXPORTAR los servicios
export const auth = getAuth(app);
export const db = getFirestore(app);