import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
  Modal,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  ProgressBar,
  Avatar,
  DefaultTheme,
} from 'react-native-paper';
import { RouteProp, useRoute } from '@react-navigation/native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { FIRESTORE_DB, FIREBASE_AUTH } from '../services/firebase';
import { collection, onSnapshot, addDoc, query } from 'firebase/firestore';
import { LineChart } from 'react-native-chart-kit';
import { SME } from '../types';

const { width } = Dimensions.get('window');

type DetailsRouteProp = RouteProp<{ Details: { item: SME } }, 'Details'>;

export default function DetailsScreen() {
  const route = useRoute<DetailsRouteProp>();
  const { item } = route.params;

  const [bookmarked, setBookmarked] = useState(false);
  const [interested, setInterested] = useState(false);
  const [reviews, setReviews] = useState<any[]>([]);
  const [lightboxVisible, setLightboxVisible] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const reviewsRef = collection(FIRESTORE_DB, 'SMES', item.id, 'reviews');
    const q = query(reviewsRef);
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: any[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });
      setReviews(items);
    });

    return unsubscribe;
  }, [item.id]);

  const handleSaveSME = async () => {
    const user = FIREBASE_AUTH.currentUser;
    if (!user) {
      alert('Please login to save.');
      return;
    }
    await addDoc(collection(FIRESTORE_DB, 'Users', user.uid, 'savedSMEs'), {
      ...item,
      savedAt: new Date(),
    });
    setInterested(true);
  };

  return (
    <ScrollView style={styles.container}>
      <View>
        <Card.Cover source={{ uri: item.coverImage }} style={styles.image} />
        <TouchableOpacity
          onPress={() => setBookmarked(!bookmarked)}
          style={styles.bookmarkButton}
        >
          <Ionicons
            name={bookmarked ? 'bookmark' : 'bookmark-outline'}
            size={28}
            color="white"
          />
        </TouchableOpacity>
      </View>

      <Card style={styles.cardContent}>
        <Card.Content>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.fundsText}>
            NZD {item.currentFunds.toLocaleString()} of NZD {item.goalFunds.toLocaleString()}
          </Text>
          <ProgressBar
            style={styles.progressBar}
            progress={item.currentFunds / item.goalFunds}
            color={DefaultTheme.colors.primary}
          />
          <Text style={styles.description}>{item.description}</Text>
          <Text style={styles.sectionTitle}>Business Information</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Location:</Text>
            <Text style={styles.infoValue}>{item.location || 'N/A'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Industry:</Text>
            <Text style={styles.infoValue}>{item.industry || 'N/A'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Established:</Text>
            <Text style={styles.infoValue}>{item.yearEstablished || 'N/A'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Founder:</Text>
            <Text style={styles.infoValue}>{item.founder || 'N/A'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Employees:</Text>
            <Text style={styles.infoValue}>
              {item.employees ? `${item.employees} employees` : 'N/A'}
            </Text>
          </View>

          {item.growth && (
            <>
              <Text style={styles.sectionTitle}>Growth Over Time</Text>
              <LineChart
                data={{ labels: item.growth.months, datasets: [{ data: item.growth.values }] }}
                width={width - 50}
                height={220}
                yAxisLabel="₱"
                chartConfig={{
                  backgroundGradientFrom: '#fff',
                  backgroundGradientTo: '#fff',
                  color: () => DefaultTheme.colors.primary,
                  labelColor: () => '#666',
                }}
                style={styles.chart}
              />
            </>
          )}

          {item.portfolioImages?.length ? (
            <>
              <Text style={styles.sectionTitle}>Portfolio</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {item.portfolioImages.map((img, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      setActiveImageIndex(index);
                      setLightboxVisible(true);
                    }}
                  >
                    <Image source={{ uri: img }} style={styles.portfolioImage} />
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <Modal
                visible={lightboxVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setLightboxVisible(false)}
              >
                <View style={styles.lightboxOverlay}>
                  <TouchableOpacity
                    style={styles.lightboxCloseArea}
                    onPress={() => setLightboxVisible(false)}
                  />
                  <View style={styles.lightboxContent}>
                    <Image
                      source={{ uri: item.portfolioImages?.[activeImageIndex] ?? '' }}
                      style={styles.lightboxImage}
                      resizeMode="contain"
                    />
                    <View style={styles.lightboxFooter}>
                      <Button
                        mode="outlined"
                        onPress={() => setActiveImageIndex((prev) => Math.max(0, prev - 1))}
                        disabled={activeImageIndex === 0}
                      >
                        Prev
                      </Button>
                      <Text style={styles.lightboxCounter}>
                        {activeImageIndex + 1}/{item.portfolioImages?.length ?? 0}
                      </Text>
                      <Button
                        mode="outlined"
                        onPress={() =>
                          setActiveImageIndex((prev) =>
                            Math.min((item.portfolioImages?.length ?? 1) - 1, prev + 1)
                          )
                        }
                        disabled={activeImageIndex === (item.portfolioImages?.length ?? 1) - 1}
                      >
                        Next
                      </Button>
                    </View>
                  </View>
                </View>
              </Modal>
            </>
          ) : null}

          <Text style={styles.sectionTitle}>Customer Reviews</Text>
          {reviews.length === 0 ? (
            <Text style={styles.emptyText}>No reviews yet.</Text>
          ) : (
            reviews.map((review, idx) => (
              <View key={idx} style={styles.reviewCard}>
                <Avatar.Image size={45} source={{ uri: review.avatar }} style={styles.avatar} />
                <View style={styles.reviewBody}>
                  <Text style={styles.reviewName}>{review.userName}</Text>
                  <Text style={styles.reviewRating}>⭐ {review.rating}/5</Text>
                  <Text>{review.comment}</Text>
                </View>
              </View>
            ))
          )}
        </Card.Content>
        <Card.Actions style={styles.actions}>
          <Button
            mode={interested ? 'contained' : 'contained-tonal'}
            icon={interested ? 'check' : 'email'}
            onPress={handleSaveSME}
            style={styles.interestedButton}
          >
            {interested ? "Interest Registered" : "I'm Interested"}
          </Button>
        </Card.Actions>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    height: 320,
  },
  bookmarkButton: {
    position: 'absolute',
    right: 16,
    top: 16,
    backgroundColor: 'rgba(0,0,0,0.34)',
    padding: 8,
    borderRadius: 24,
  },
  cardContent: {
    marginHorizontal: 16,
    marginTop: -32,
    borderRadius: 24,
    paddingBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  fundsText: {
    color: '#555',
    marginBottom: 10,
  },
  progressBar: {
    height: 10,
    borderRadius: 10,
    marginBottom: 16,
  },
  description: {
    marginBottom: 16,
    color: '#444',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoLabel: {
    color: '#555',
    fontWeight: '600',
  },
  infoValue: {
    color: '#333',
  },
  chart: {
    borderRadius: 16,
  },
  portfolioImage: {
    width: 140,
    height: 120,
    borderRadius: 16,
    marginRight: 12,
  },
  lightboxOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lightboxCloseArea: {
    ...StyleSheet.absoluteFillObject,
  },
  lightboxContent: {
    width: '92%',
    height: '82%',
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#111',
    justifyContent: 'center',
  },
  lightboxImage: {
    width: '100%',
    height: '80%',
  },
  lightboxFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  lightboxCounter: {
    color: '#fff',
  },
  reviewCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  avatar: {
    marginRight: 12,
  },
  reviewBody: {
    flex: 1,
  },
  reviewName: {
    fontWeight: '700',
  },
  reviewRating: {
    marginBottom: 6,
    color: '#666',
  },
  emptyText: {
    color: '#777',
    marginBottom: 10,
  },
  actions: {
    justifyContent: 'center',
    marginTop: 8,
  },
  interestedButton: {
    width: '100%',
  },
});
