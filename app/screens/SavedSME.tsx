import React, { useEffect, useState } from "react";
import { View, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { Text, Card } from "react-native-paper";
import { FIREBASE_AUTH, FIRESTORE_DB } from "../../FirebaseConfig";
import { collection, getDocs } from "firebase/firestore";

export default function SavedSMEs({ navigation }: any) {
  const [savedSMEs, setSavedSMEs] = useState([]);

  useEffect(() => {
    const fetchSavedSMEs = async () => {
      const user = FIREBASE_AUTH.currentUser;
      if (!user) return;

      const ref = collection(FIRESTORE_DB, "Users", user.uid, "savedSMEs");
      const querySnapshot = await getDocs(ref);

      const items: any = [];
      querySnapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });

      setSavedSMEs(items);
    };

    fetchSavedSMEs();
  }, []);

  return (
    <ScrollView style={styles.container}>
      {savedSMEs.length === 0 && (
        <Text style={styles.emptyMessage}>
          You have no saved SMEs yet.
        </Text>
      )}

      {savedSMEs.map((item: any) => (
        <TouchableOpacity key={item.id}>
          <Card style={styles.card}>
            <Card.Cover source={{ uri: item.coverImage }} />
            <Card.Content>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text>{item.description}</Text>
            </Card.Content>
          </Card>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  emptyMessage: {
    marginTop: 30,
    textAlign: "center",
    fontSize: 18,
    color: "gray",
    fontStyle: "italic"
  },
  card: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
