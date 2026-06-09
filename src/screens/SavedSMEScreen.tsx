import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Card } from 'react-native-paper';
import { FIREBASE_AUTH, FIRESTORE_DB } from '../services/firebase';
import { collection, getDocs } from 'firebase/firestore';

export default function SavedSMEScreen() {
  const [savedSMEs, setSavedSMEs] = useState<any[]>([]);

  useEffect(() => {
    const fetchSavedSMEs = async () => {
      const user = FIREBASE_AUTH.currentUser;
      if (!user) return;
      const ref = collection(FIRESTORE_DB, 'Users', user.uid, 'savedSMEs');
      const querySnapshot = await getDocs(ref);
      const items: any[] = [];
      querySnapshot.forEach((doc) => items.push({ id: doc.id, ...doc.data() }));
      setSavedSMEs(items);
    };
    fetchSavedSMEs();
  }, []);

  return (
    <ScrollView style={styles.container}>
      {savedSMEs.length === 0 ? (
        <Text style={styles.emptyMessage}>You have no saved SMEs yet.</Text>
      ) : (
        savedSMEs.map((item) => (
          <TouchableOpacity key={item.id} style={styles.cardWrapper}>
            <Card style={styles.card} mode="elevated">
              {item.coverImage ? <Card.Cover source={{ uri: item.coverImage }} /> : null}
              <Card.Content>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text>{item.description}</Text>
              </Card.Content>
            </Card>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  emptyMessage: {
    marginTop: 40,
    textAlign: 'center',
    fontSize: 18,
    color: 'gray',
  },
  cardWrapper: {
    marginBottom: 16,
  },
  card: {
    borderRadius: 18,
    overflow: 'hidden',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
});
