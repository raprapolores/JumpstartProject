import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Initialize Firebase with your config
const firebaseConfig = {
	apiKey: 'AIzaSyAPhWSy4GhLOSHBi8oid3wLpMIqOd8aujc',
	authDomain: 'jumpstart-f8fff.firebaseapp.com',
	projectId: 'jumpstart-f8fff',
	storageBucket: 'jumpstart-f8fff.firebasestorage.app',
	messagingSenderId: '825412990363',
	appId: '1:825412990363:web:ad5a6bf014b1e2d7e89d3e'
};

export const FIREBASE_APP = initializeApp(firebaseConfig);
export const FIRESTORE_DB = getFirestore(FIREBASE_APP);
export const FIREBASE_AUTH = getAuth(FIREBASE_APP);