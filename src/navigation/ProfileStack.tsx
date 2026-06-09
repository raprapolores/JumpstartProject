import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProfileScreen from '../screens/ProfileScreen';
import SavedSMEScreen from '../screens/SavedSMEScreen';

export type ProfileStackParamList = {
  ProfileMain: undefined;
  SavedSME: undefined;
};

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export default function ProfileStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ProfileMain"
        component={ProfileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SavedSME"
        component={SavedSMEScreen}
        options={{ title: 'Saved SMEs' }}
      />
    </Stack.Navigator>
  );
}
