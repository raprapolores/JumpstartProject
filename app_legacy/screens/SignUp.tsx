import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { TextInput, Button, Text } from "react-native-paper";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { FIRESTORE_DB, FIREBASE_AUTH } from "../../FirebaseConfig";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { doc, setDoc, collection } from "firebase/firestore";


export type AuthStackParamList = {
  Login: undefined;
  SignUp: undefined;
  List: undefined;
};

type Props = NativeStackScreenProps<AuthStackParamList, "SignUp">;

export default function SignUp({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignUp = async () => {
    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(FIREBASE_AUTH, email.trim(), password);
      const uid = userCredential.user.uid;
      const user = userCredential.user;

      // 2. Extract display name from email
      const displayName = email.split("@")[0];

      // 3. Update Firebase Auth profile
      await updateProfile(user, { displayName });

      // 2. Create Firestore document under Users / UID
      await setDoc(doc(FIRESTORE_DB, "Users", uid), {
        uid,
        email,
        displayName,
        createdAt: new Date(),
      });

      // 3. Create subcollections activities and savedSMEs
      // Firestore automatically creates collection paths when you write at least one doc.
      await setDoc(
        doc(collection(FIRESTORE_DB, "Users", uid, "activities")),
        { init: true }
      );

      await setDoc(
        doc(collection(FIRESTORE_DB, "Users", uid, "savedSMEs")),
        { init: true }
      );

    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={{ marginBottom: 20 }}>
        Sign Up
      </Text>

      <TextInput
        label="Email"
        value={email}
        onChangeText={text => setEmail(text.trim())}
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

      {error ? <Text style={{ color: "red" }}>{error}</Text> : null}

      <Button mode="contained" onPress={handleSignUp} style={{ marginTop: 16 }}>
        Sign Up
      </Button>

      <Button
        mode="text"
        onPress={() => navigation.goBack()}
        style={{ marginTop: 12 }}
      >
        Already have an account? Login
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center" },
  input: { marginBottom: 12 },
});
