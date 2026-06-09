import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Profile from "../screens/Profile";
import SavedSME from "../screens/SavedSME";

const Stack = createNativeStackNavigator();

export default function ProfileStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="ProfileMain" 
        component={Profile} 
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="SavedSME" 
        component={SavedSME} 
        options={{ title: "Saved SMEs" }}
      />
    </Stack.Navigator>
  );
}
