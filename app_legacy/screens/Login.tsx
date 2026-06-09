import React, { useState, useEffect } from "react";
import { View, StyleSheet } from "react-native";
import { TextInput, Button, Text } from "react-native-paper";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithCredential, createUserWithEmailAndPassword } from "firebase/auth";
import * as Google from "expo-auth-session/providers/google";
import { FIREBASE_AUTH } from "../../FirebaseConfig";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import * as WebBrowser from "expo-web-browser";
import * as AuthSession from "expo-auth-session";

WebBrowser.maybeCompleteAuthSession();

export type AuthStackParamList = {
  Login: undefined;
  SignUp: undefined;
  List: undefined; // or whatever you want after login
};

type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [request, response, promptAsync] = Google.useAuthRequest({
  // webClientId: "825412990363-1jiq2vj339v9n5qmgppoqid52c0qp6ke.apps.googleusercontent.com",
  // redirectUri: AuthSession.makeRedirectUri(),
  // scopes: ["openid", "profile", "email"],
    clientId: "825412990363-1jiq2vj339v9n5qmgppoqid52c0qp6ke.apps.googleusercontent.com",
});


  useEffect(() => {
    if (response?.type === "success") {
      const { id_token } = response.params;
      const credential = GoogleAuthProvider.credential(id_token);
      signInWithCredential(FIREBASE_AUTH, credential).catch((err) => setError(err.message));
    }
  }, [response]);

  const handleEmailLogin = async () => {
    try {
      await signInWithEmailAndPassword(FIREBASE_AUTH, email, password);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSignUp = async () => {
    try {
      await createUserWithEmailAndPassword(FIREBASE_AUTH, email, password);
      navigation.replace("List"); // after successful signup
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={{ marginBottom: 20 }}>
        Login
      </Text>

      <TextInput
        label="Email"
        mode="outlined"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        label="Password"
        mode="outlined"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      {error ? <Text style={{ color: "red" }}>{error}</Text> : null}

      <Button mode="contained" onPress={handleEmailLogin} style={{ marginTop: 16 }}>
        Login
      </Button>

      {/* Redirect to SignUp Screen */}
      <Button
        mode="text"
        onPress={() => navigation.navigate("SignUp")}
        style={{ marginTop: 12 }}
      >
        Don't have an account? Sign Up
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center" },
  input: { marginBottom: 12 },
});