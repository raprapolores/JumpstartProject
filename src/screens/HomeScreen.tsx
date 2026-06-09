import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { FIRESTORE_DB } from '../services/firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../navigation/HomeStack';
import SMECard from '../components/SMECard';
import SkeletonList from '../components/SkeletonList';
import { SME } from '../types';
import { Text } from 'react-native-paper';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

const DEFAULT_CATEGORY = 'All';

export default function HomeScreen({ navigation }: Props) {
  const [smes, setSMES] = useState<SME[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>(DEFAULT_CATEGORY);

  useEffect(() => {
    const smeRef = collection(FIRESTORE_DB, 'SMES');
    const unsubscribe = onSnapshot(smeRef, (snapshot) => {
      const data: SME[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as SME[];
      setSMES(data);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(smes.map((item) => item.industry?.trim() || 'Other'))
    );
    return [DEFAULT_CATEGORY, ...uniqueCategories];
  }, [smes]);

  const filteredSMEs = useMemo(
    () =>
      selectedCategory === DEFAULT_CATEGORY
        ? smes
        : smes.filter((item) => (item.industry?.trim() || 'Other') === selectedCategory),
    [smes, selectedCategory]
  );

  const renderItem = ({ item }: { item: SME }) => (
    <SMECard
      item={item}
      onPress={() => navigation.navigate('Details', { item })}
    />
  );

  const renderCategoryChips = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.headerTitle}>Categories</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryList}>
        {categories.map((category) => {
          const isActive = category === selectedCategory;
          return (
            <TouchableOpacity
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={[styles.categoryChip, isActive && styles.activeCategoryChip]}
            >
              <Text style={[styles.categoryText, isActive && styles.activeCategoryText]}>{category}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

  if (loading) {
    return <SkeletonList />;
  }

  return (
    <View style={styles.container}>
      <MaterialIcons name="star" size={24} color="orange" style={styles.starIcon} />
      <FlatList
        data={filteredSMEs}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={renderCategoryChips}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  starIcon: {
    marginHorizontal: 20,
    marginTop: 10,
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  categoryList: {
    paddingRight: 20,
  },
  categoryChip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 24,
    backgroundColor: '#F2F2F2',
    marginRight: 10,
  },
  activeCategoryChip: {
    backgroundColor: '#6200ee',
  },
  categoryText: {
    color: '#333',
    fontWeight: '600',
  },
  activeCategoryText: {
    color: '#fff',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
});
