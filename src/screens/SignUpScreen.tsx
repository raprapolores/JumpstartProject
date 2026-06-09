import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { FirebaseError } from 'firebase/app';
import { FIREBASE_AUTH, FIRESTORE_DB } from '../services/firebase';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { doc, setDoc, collection } from 'firebase/firestore';

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

export default function SignUpScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignUp = async () => {
    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(FIREBASE_AUTH, email.trim(), password);
      const uid = userCredential.user.uid;
      await updateProfile(userCredential.user, { displayName: email.split('@')[0] });
      await setDoc(doc(FIRESTORE_DB, 'Users', uid), {
        uid,
        email,
        displayName: email.split('@')[0],
        createdAt: new Date(),
      });
      await setDoc(doc(collection(FIRESTORE_DB, 'Users', uid, 'activities')), { init: true });
      await setDoc(doc(collection(FIRESTORE_DB, 'Users', uid, 'savedSMEs')), { init: true });
      navigation.replace('Login');
    } catch (err: any) {
      setError(err.message || 'Unable to create account.');
    }
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Sign Up
      </Text>

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        mode="outlined"
        style={styles.input}
      />
      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        mode="outlined"
        style={styles.input}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      <Button mode="contained" onPress={handleSignUp} style={styles.button}>
        Sign Up
      </Button>
      <Button mode="text" onPress={() => navigation.goBack()}>
        Already have an account? Login
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#fff' },
  title: { marginBottom: 24 },
  input: { marginBottom: 12 },
  button: { marginBottom: 12 },
  errorText: { color: 'red', marginBottom: 12 },
});
