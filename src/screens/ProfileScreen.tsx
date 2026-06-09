import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Card, Text, Button, Divider, List, Switch, Dialog, Portal, DefaultTheme } from 'react-native-paper';
import { signOut } from 'firebase/auth';
import { FIREBASE_AUTH, FIRESTORE_DB } from '../services/firebase';
import { doc, getDoc } from 'firebase/firestore';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function ProfileScreen({ navigation }: any) {
  const [isTrackingEnabled, setIsTrackingEnabled] = useState(false);
  const [logoutDialogVisible, setLogoutDialogVisible] = useState(false);
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      const user = FIREBASE_AUTH.currentUser;
      if (!user) return;
      const userDocRef = doc(FIRESTORE_DB, 'Users', user.uid);
      const userSnap = await getDoc(userDocRef);
      if (userSnap.exists()) {
        setUserData(userSnap.data());
      }
    };
    fetchUserData();
  }, []);

  const handleLogout = async () => {
    await signOut(FIREBASE_AUTH);
    setLogoutDialogVisible(false);
  };

  return (
    <View style={styles.container}>
      <Card style={styles.profileCard}>
        <Card.Content style={styles.centered}>
          <Image source={{ uri: 'https://i.pravatar.cc/215' }} style={styles.profileImage} />
          <Text variant="headlineMedium" style={{ marginTop: 10 }}>
            {userData?.displayName || 'Your name'}
          </Text>
          <Text variant="bodyMedium" style={styles.subtext}>
            {userData?.email || 'No email available'}
          </Text>
        </Card.Content>

        <Card.Content style={styles.statsContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('SavedSME')} style={styles.statItem}>
            <MaterialIcons name="mark-email-read" size={24} color={DefaultTheme.colors.primary} />
            <Text>My SMEs</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('SavedSME')} style={styles.statItem}>
            <Ionicons name="save-sharp" size={24} color={DefaultTheme.colors.primary} />
            <Text>Saved</Text>
          </TouchableOpacity>
        </Card.Content>
      </Card>

      <List.Item
        title="Enable Activity Tracking"
        description="Smart matchmaking for showing SMEs"
        left={(props) => <List.Icon {...props} icon="radar" />}
        right={() => (
          <Switch value={isTrackingEnabled} onValueChange={() => setIsTrackingEnabled(!isTrackingEnabled)} />
        )}
      />

      <Card style={styles.menuCard}>
        <List.Item title="Edit Profile" left={(props) => <List.Icon {...props} icon="account-edit" />} onPress={() => {}} />
        <Divider />
        <List.Item title="Settings" left={(props) => <List.Icon {...props} icon="cog-outline" />} onPress={() => {}} />
        <Divider />
        <List.Item
          title="Log Out"
          titleStyle={{ color: 'red' }}
          left={(props) => <List.Icon {...props} icon="logout" color="red" />}
          onPress={() => setLogoutDialogVisible(true)}
        />
      </Card>

      <Portal>
        <Dialog visible={logoutDialogVisible} onDismiss={() => setLogoutDialogVisible(false)}>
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
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  profileCard: {
    marginBottom: 18,
    borderRadius: 20,
  },
  centered: {
    alignItems: 'center',
  },
  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 60,
  },
  subtext: {
    color: 'gray',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 18,
  },
  statItem: {
    alignItems: 'center',
  },
  menuCard: {
    marginTop: 16,
    borderRadius: 20,
  },
});
