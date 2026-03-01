'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User, 
  onAuthStateChanged, 
  signOut, 
  GoogleAuthProvider, 
  signInWithPopup 
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
// Asumiendo que esta utilidad crea el documento del usuario en Firestore
import { createUserProfile } from '@/lib/firestore-utils';

// 1. Definición de la forma de nuestro contexto
interface AuthContextType {
  user: User | null;         // El objeto de usuario de Firebase
  loading: boolean;          // Para saber si Firebase aún está verificando la sesión
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

// 2. Crear el contexto con un valor inicial indefinido
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 3. Escuchador de estado de autenticación de Firebase
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          // Si el usuario existe, intentamos crear/actualizar su perfil en Firestore
          // Esto asegura que siempre haya un registro de él en la base de datos
          await createUserProfile(firebaseUser);
          setUser(firebaseUser);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Error al procesar el perfil de usuario:", error);
      } finally {
        // Marcamos que la carga ha terminado, sea con éxito o no
        setLoading(false);
      }
    });

    // Limpieza del escuchador al desmontar el componente
    return () => unsubscribe();
  }, []);

  // 4. Función para iniciar sesión con Google
  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Error en Login de Google:", error);
    }
  };

  // 5. Función para cerrar sesión
  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, loginWithGoogle, logout }}>
      {/* ESTRATÉGICO: No renderizamos los hijos hasta que loading sea false.
          Esto evita que los componentes intenten leer Firestore sin un usuario activo.
      */}
      {!loading ? (
        children
      ) : (
        <div className="h-screen w-full flex items-center justify-center bg-black text-white">
          <div className="flex flex-col items-center gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
            <p className="text-lg font-light tracking-widest">CARGANDO TU MUNDO...</p>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
}

// 6. Hook personalizado para usar el contexto fácilmente
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
}