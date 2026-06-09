import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PaperProvider,MD3LightTheme as DefaultTheme } from 'react-native-paper';
import List from "../screens/List"; // your main Home screen component
import Details from '../screens/Details';
import SavedSME from '../screens/SavedSME';

export type HomeStackParamList = {
  List: undefined;
  // Add more screens here if needed:
  Details: { item: any};
  SavedSME: undefined;
};

const Stack = createNativeStackNavigator<HomeStackParamList>();
const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors
  },
};

export default function HomeStackNavigation() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="List" component={List} 
      options={{
        title: "Home",
        headerStyle: { backgroundColor: DefaultTheme.colors.primary},
        headerTintColor: 'white'
      }}/>
      <Stack.Screen 
      name="Details" 
      component={Details} 
      options={({ route }) => ({
        title: route.params?.item?.title || "Details",
        headerShown: true,
        headerStyle: { backgroundColor: DefaultTheme.colors.primary},
        headerTintColor: 'white',
      })}/>
      <Stack.Screen name="SavedSME" component={SavedSME} />

    </Stack.Navigator>
  )
}
