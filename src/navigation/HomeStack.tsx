import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import SavedSMEScreen from '../screens/SavedSMEScreen';

export type HomeStackParamList = {
  Home: undefined;
  Details: { item: any };
  SavedSME: undefined;
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Explore',
          headerShown: true,
          headerStyle: { backgroundColor: '#fff' },
          headerTintColor: '#333',
          headerTitleStyle: { fontWeight: '700' },
        }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={({ route }) => ({
          title: route.params?.item?.title || 'Details',
          headerShown: true,
        })}
      />
      <Stack.Screen
        name="SavedSME"
        component={SavedSMEScreen}
        options={{ title: 'Saved SMEs' }}
      />
    </Stack.Navigator>
  );
}
