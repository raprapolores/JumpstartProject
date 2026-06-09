import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function SkeletonList() {
  return (
    <View style={styles.container}>
      {[1, 2, 3].map((item) => (
        <View key={item} style={styles.card}>
          <View style={styles.image} />
          <View style={styles.lineShort} />
          <View style={styles.lineLong} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 16,
  },
  card: {
    backgroundColor: '#F0F0F0',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
  },
  image: {
    height: 180,
    borderRadius: 14,
    backgroundColor: '#DADADA',
    marginBottom: 12,
  },
  lineShort: {
    width: '60%',
    height: 14,
    backgroundColor: '#E3E3E3',
    borderRadius: 8,
    marginBottom: 8,
  },
  lineLong: {
    width: '90%',
    height: 14,
    backgroundColor: '#E3E3E3',
    borderRadius: 8,
  },
});
