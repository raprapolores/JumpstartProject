import React, { useState, useEffect} from "react";
import { View, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Card, Text, Button, Divider, List, Switch, Dialog, Portal, DefaultTheme } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { signOut } from "firebase/auth";
import { FIREBASE_AUTH, FIRESTORE_DB } from "../../FirebaseConfig";
import { doc, getDoc } from "firebase/firestore";

import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const Profile = ({ navigation }: any) => {

    const [isTrackingEnabled, setIsTrackingEnabled] = useState(false);
    const [logoutDialogVisible, setLogoutDialogVisible] = useState(false);
    const [userData, setUserData] = useState<any>(null);
    const [savedSMEs, setSavedSMEs] = useState([]);
    

    // Retrieve data onMount
    useEffect(() => {
      const fetchUserData = async () => {
        const user = FIREBASE_AUTH.currentUser;

        if (!user) return;

        const userDocRef = doc(FIRESTORE_DB, "Users", user.uid);
        const userSnap = await getDoc(userDocRef);

        if (userSnap.exists()) {
          setUserData(userSnap.data()); // contains displayName and email
        }
      };

      fetchUserData();
    }, []);

    // Logout Function
    const handleLogout = async () => {
    try {
      await signOut(FIREBASE_AUTH);
      setLogoutDialogVisible(false);
      // AuthWrapper will automatically redirect to Login
    } catch (err: any) {
      console.log(err.message);
    }
  };
  return (
    <SafeAreaProvider style={styles.safe}>
      <View style={styles.container}>
          {/* --- Profile Header --- */}
          <Card style={styles.profileCard}>
            <Card.Content style={{ alignItems: "center" }}>
              <Image
                source={{ uri: "https://i.pravatar.cc/215" }}
                style={styles.profileImage}
              />
              <Text variant="headlineMedium" style={{ marginTop: 10 }}>
                {userData?.displayName || "Loading..."}
              </Text>

              <Text variant="bodyMedium" style={{ color: "gray" }}>
                {userData?.email || ""}
              </Text>
            </Card.Content>

            <Card.Content style={styles.statsContainer}>
              <View style={styles.statItem}>
                <TouchableOpacity onPress={() => navigation.navigate("SavedSME")} style={styles.statItem}>
                  <MaterialIcons name="mark-email-read" size={24} color={DefaultTheme.colors.primary} />
                  <Text onPress={() => navigation.navigate("SavedSME")}>My SMEs</Text>
                </TouchableOpacity>
              </View>

              {/* <View style={styles.statItem}>
                <Text variant="titleLarge" style={styles.statNumber}>$45k</Text>
                <Text>Funds Raised</Text>
              </View> */}

              <View style={styles.statItem}>
                <TouchableOpacity onPress={() => navigation.navigate("SavedSME")} style={styles.statItem}>
                  <Ionicons name="save-sharp" size={24} color={DefaultTheme.colors.primary} />
                  <Text>Saved</Text>
                </TouchableOpacity>
              </View>
            </Card.Content>
          </Card>
           {/* Toggle Switch */}
          <List.Item
            title="Enable Activity Tracking"
            description="Smart matchmaking for showing SMEs"
            left={(props) => <List.Icon {...props} icon="radar" />}
            right={() => (
              <Switch
                value={isTrackingEnabled}
                onValueChange={() =>
                  setIsTrackingEnabled(!isTrackingEnabled)
                }
              />
            )}
          />
          {/* --- Menu List Items --- */}
          <Card style={styles.menuCard}>
            <List.Item
              title="Edit Profile"
              left={props => <List.Icon {...props} icon="account-edit" />}
              onPress={() => console.log("Edit Profile")}
            />
            <Divider />

            <List.Item
              title="Settings"
              left={props => <List.Icon {...props} icon="cog-outline" />}
              onPress={() => console.log("Settings")}
            />
            <Divider />

            <List.Item
              title="Log Out"
              titleStyle={{ color: "red" }}
              left={props => (
                <List.Icon {...props} icon="logout" color="red" />
              )}
              onPress={() => setLogoutDialogVisible(true)}
            />
          </Card>
          {/* --- LOGOUT CONFIRMATION DIALOG --- */}
          <Portal>
            <Dialog
              visible={logoutDialogVisible}
              onDismiss={() => setLogoutDialogVisible(false)}
            >
              <Dialog.Title>Confirm Logout</Dialog.Title>
              <Dialog.Content>
                <Text>Are you sure you want to logout?</Text>
              </Dialog.Content>
              <Dialog.Actions>
                <Button onPress={() => setLogoutDialogVisible(false)}>Cancel</Button>
                <Button onPress={handleLogout}>Logout</Button>
              </Dialog.Actions>
            </Dialog>
          </Portal>
          {/*--- Enabling Track Activity Dialog --- */}
          <Portal>
            <Dialog
              visible={logoutDialogVisible}
              onDismiss={() => setLogoutDialogVisible(false)}
            >
              <Dialog.Title>Confirm Logout</Dialog.Title>
              <Dialog.Content>
                <Text>Are you sure you want to logout?</Text>
              </Dialog.Content>
              <Dialog.Actions>
                <Button onPress={() => setLogoutDialogVisible(false)}>Cancel</Button>
                <Button onPress={handleLogout}>Logout</Button>
              </Dialog.Actions>
            </Dialog>
          </Portal>
        </View>
    </SafeAreaProvider>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 20,
  },

  profileCard: {
    paddingVertical: 20,
    marginBottom: 20,
  },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 60,
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },

  statItem: {
    alignItems: "center",
  },

  statNumber: {
    fontWeight: "bold",
    color: DefaultTheme.colors.primary
  },

  menuCard: {
    marginTop: 10,
  },

  safe: {
    flex: 1,
    paddingTop: 50, // optional extra spacing
  },
});