import React, { useState, useEffect } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
} from "react-native";
import {
  Text,
  Card,
  Button,
  ProgressBar,
  DefaultTheme,
  Avatar,
} from "react-native-paper";
import { RouteProp, useRoute } from "@react-navigation/native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { FIREBASE_AUTH, FIRESTORE_DB } from "../../FirebaseConfig";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  doc,
  getDoc,
} from "firebase/firestore";

import ImageViewing from "react-native-image-viewing";
import { LineChart } from "react-native-chart-kit";

const { width } = Dimensions.get("window");

type DetailsScreenParams = {
  item: {
    id: string;
    title: string;
    description: string;
    currentFunds: number;
    goalFunds: number;
    coverImage: string;
    location?: string;
    yearEstablished?: number;
    industry?: string;
    founder?: string;
    employees?: number;
    portfolioImages?: string[];
    growth?: { months: string[]; values: number[] };
  };
};

export default function Details() {
  const route = useRoute<RouteProp<{ Details: DetailsScreenParams }, "Details">>();
  const { item } = route.params;

  const [bookmarked, setBookmarked] = useState(false);
  const [interested, setInterested] = useState(false);
  const [reviews, setReviews] = useState<any[]>([]);
  const [lightboxVisible, setLightboxVisible] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  /* ----------------------- Load Reviews ----------------------- */
  useEffect(() => {
    const reviewsRef = collection(FIRESTORE_DB, "SMES", item.id, "reviews");
    const q = query(reviewsRef);

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const temp: any[] = [];
      snapshot.forEach((doc) => {
        temp.push({ id: doc.id, ...doc.data() });
      });
      setReviews(temp);
    });

    return unsubscribe;
  }, []);

  /* ---------------------- Save SME (Interested) --------------------- */
  const handleSaveSME = async () => {
    setInterested(true);
    const user = FIREBASE_AUTH.currentUser;
    if (!user) {
      alert("Please login to save.");
      return;
    }

    await addDoc(collection(FIRESTORE_DB, "Users", user.uid, "savedSMEs"), {
      ...item,
      savedAt: new Date(),
    });

    alert("Interest Registered!");
  };

  return (
    <ScrollView style={styles.container}>
      {/* ---------------- TOP IMAGE ---------------- */}
      <View>
        <Card.Cover source={{ uri: item.coverImage }} style={styles.image} />

        <TouchableOpacity
          onPress={() => setBookmarked(!bookmarked)}
          style={styles.bookmarkButton}
        >
          <Ionicons
            name={bookmarked ? "bookmark" : "bookmark-outline"}
            size={28}
            color="white"
          />
        </TouchableOpacity>
      </View>

      {/* ---------------- MAIN CARD ---------------- */}
      <Card style={styles.cardContent}>
        <Card.Content>
          {/* Title */}
          <Text style={styles.title}>{item.title}</Text>

          {/* Funds */}
          <Text style={styles.fundsText}>
            NZD {item.currentFunds.toLocaleString()} of{" "}
            {item.goalFunds.toLocaleString()}
          </Text>

          <ProgressBar
            style={styles.progressBar}
            progress={item.currentFunds / item.goalFunds}
            color={DefaultTheme.colors.primary}
          />

          {/* Description */}
          <Text style={styles.description}>{item.description}</Text>

          {/* ---------------- Business Info ---------------- */}
          <Text style={styles.sectionTitle}>Business Information</Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Location:</Text>
            <Text style={styles.infoValue}>{item.location || "N/A"}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Industry:</Text>
            <Text style={styles.infoValue}>{item.industry || "N/A"}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Established:</Text>
            <Text style={styles.infoValue}>
              {item.yearEstablished || "N/A"}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Founder:</Text>
            <Text style={styles.infoValue}>{item.founder || "N/A"}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Employees:</Text>
            <Text style={styles.infoValue}>
              {item.employees ? item.employees + " employees" : "N/A"}
            </Text>
          </View>

          {/* ---------------- Growth Chart ---------------- */}
          {item.growth && (
            <>
              <Text style={styles.sectionTitle}>Growth Over Time</Text>

              <LineChart
                data={{
                  labels: item.growth.months,
                  datasets: [{ data: item.growth.values }],
                }}
                width={width - 50}
                height={220}
                yAxisLabel="₱"
                chartConfig={{
                  backgroundGradientFrom: "#fff",
                  backgroundGradientTo: "#fff",
                  color: () => DefaultTheme.colors.primary,
                  labelColor: () => "#666",
                }}
                style={styles.chart}
              />
            </>
          )}

          {/* ---------------- Portfolio Images ---------------- */}
          {item.portfolioImages && item.portfolioImages.length > 0 && (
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
            </>
          )}

          <ImageViewing
            images={(item.portfolioImages || []).map((i) => ({ uri: i }))}
            imageIndex={activeImageIndex}
            visible={lightboxVisible}
            onRequestClose={() => setLightboxVisible(false)}
          />

          {/* ---------------- Reviews ---------------- */}
          <Text style={styles.sectionTitle}>Customer Reviews</Text>

          {reviews.length === 0 ? (
            <Text style={{ color: "#777", marginBottom: 10 }}>
              No reviews yet.
            </Text>
          ) : (
            reviews.map((review, index) => (
              <View key={index} style={styles.reviewCard}>
                <Avatar.Image
                  size={45}
                  source={{ uri: review.avatar }}
                  style={{ marginRight: 10 }}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.reviewName}>{review.userName}</Text>
                  <Text style={styles.reviewRating}>⭐ {review.rating}/5</Text>
                  <Text style={styles.reviewComment}>{review.comment}</Text>
                </View>
              </View>
            ))
          )}
        </Card.Content>

        {/* ---------------- Buttons ---------------- */}
        <Card.Actions style={styles.actions}>
          <Button
            mode={interested ? "contained" : "contained-tonal"}
            icon={interested ? "check" : "email"}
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

/* ---------------------- Styles ---------------------- */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },

  image: { width: width, height: 260 },

  bookmarkButton: {
    position: "absolute",
    top: 20,
    right: 20,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 10,
    borderRadius: 50,
  },

  cardContent: {
    margin: 16,
    borderRadius: 12,
    paddingBottom: 20,
    elevation: 3,
  },

  title: { fontSize: 28, fontWeight: "bold", marginBottom: 10 },

  fundsText: {
    textAlign: "center",
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 10,
    color: "#444",
  },

  progressBar: {
    height: 10,
    borderRadius: 5,
    marginBottom: 20,
  },

  description: {
    fontSize: 17,
    lineHeight: 24,
    color: "#555",
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 15,
    marginBottom: 8,
  },

  infoRow: {
    flexDirection: "row",
    marginBottom: 6,
  },

  infoLabel: { width: 150, fontWeight: "600", fontSize: 15 },

  infoValue: { fontSize: 15, color: "#555" },

  chart: {
    marginVertical: 10,
    borderRadius: 12,
  },

  portfolioImage: {
    width: 150,
    height: 120,
    borderRadius: 10,
    marginRight: 10,
  },

  reviewCard: {
    flexDirection: "row",
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderColor: "#ddd",
  },

  reviewName: { fontSize: 16, fontWeight: "600" },

  reviewRating: { color: "#ffa500", fontWeight: "600" },

  reviewComment: { color: "#555", marginTop: 4 },

  actions: { justifyContent: "center" },

  interestedButton: {
    width: "90%",
    alignSelf: "center",
    paddingVertical: 6,
    borderRadius: 8,
  },
});
