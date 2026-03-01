import { db } from './firebase';
import {
  doc,
  setDoc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  createdAt: any;
}

export interface Flower {
  type: string; // A-Z letter
  position: [number, number, number];
  scale: number;
  plantedAt: number;
}

export interface Garden {
  userId: string;
  name?: string;
  timestamp: any;
  flowers: Flower[];
}

export async function createUserProfile(user: any): Promise<void> {
  const userRef = doc(db, 'users', user.uid);
  const userDoc = await getDoc(userRef);

  if (!userDoc.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email || '',
      displayName: user.displayName || '',
      photoURL: user.photoURL || '',
      createdAt: serverTimestamp(),
    } as UserProfile);
  }
}

export async function saveGarden(userId: string, garden: Omit<Garden, 'userId'>): Promise<string> {
  const gardensRef = collection(db, 'gardens');
  const gardenDoc = {
    userId,
    ...garden,
  };
  
  const docRef = await setDoc(
    doc(gardensRef),
    gardenDoc
  );
  
  // Return the doc ID
  return doc(gardensRef).id;
}

export async function getUserGardens(userId: string): Promise<Garden[]> {
  const gardensRef = collection(db, 'gardens');
  const q = query(gardensRef, where('userId', '==', userId));
  const querySnapshot = await getDocs(q);
  
  return querySnapshot.docs.map(doc => ({
    userId,
    ...doc.data(),
  } as Garden));
}
