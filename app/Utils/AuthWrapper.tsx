import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { ActivityIndicator } from "react-native-paper";
import { onAuthStateChanged, User } from "firebase/auth";
import { FIREBASE_AUTH } from "../../FirebaseConfig";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/Login";
import AppTabs from "./AppTabs";
import SignUp from "../screens/SignUp";
import SavedSME from "../screens/SavedSME";


export type AuthStackParamList = {
  Login: undefined;
  SignUp: undefined;
  SavedSME: undefined;
  List: undefined; // or whatever you want after login
};

const Stack = createNativeStackNavigator<AuthStackParamList>();


export default function AuthWrapper() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(FIREBASE_AUTH, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);
return (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Screen name="List" component={AppTabs} />
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="SignUp" component={SignUp} />
          </>
        )}
    </Stack.Navigator>
)
}