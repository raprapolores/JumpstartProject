import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer, TabActions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider,MD3LightTheme as DefaultTheme } from 'react-native-paper';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import List from './app/screens/List';
import Details from './app/screens/Details';
import { AppRegistry } from 'react-native';
import MyTabBar from './app/Utils/TabBar';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Profile from './app/screens/Profile';
import AuthWrapper from "./app/Utils/AuthWrapper";


export type HomeStackParamsList = {
  List: undefined;
  Details: { item: any};
}

const Stack = createNativeStackNavigator<HomeStackParamsList>();
const Tab = createBottomTabNavigator();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors
  },
};

// function HomeStackNavigation() {
//   return (
//     <Stack.Navigator>
//       <Stack.Screen name="List" component={List} 
//       options={{
//         title: "Home",
//         headerStyle: { backgroundColor: DefaultTheme.colors.primary},
//         headerTintColor: 'white'
//       }}/>
//       <Stack.Screen 
//       name="Details" 
//       component={Details} 
//       options={({ route }) => ({
//         title: route.params?.item?.title || "Details",
//         headerShown: true,
//         headerStyle: { backgroundColor: DefaultTheme.colors.primary},
//         headerTintColor: 'white',
//       })}/>
//     </Stack.Navigator>
//   )
// }

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaProvider>
        <PaperProvider theme={theme}>
          <NavigationContainer>
            <AuthWrapper />
          </NavigationContainer>
        </PaperProvider>
      </SafeAreaProvider>
    </SafeAreaProvider>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
