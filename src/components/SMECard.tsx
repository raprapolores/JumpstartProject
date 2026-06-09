import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SME } from '../types';

interface SMECardProps {
  item: SME;
  onPress: () => void;
}

export default function SMECard({ item, onPress }: SMECardProps) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.wrapper}>
      <Card style={styles.card} mode="elevated">
        {item.coverImage ? (
          <Card.Cover source={{ uri: item.coverImage }} style={styles.cover} />
        ) : null}
        <Card.Content>
          <Text variant="titleMedium" style={styles.title} numberOfLines={1}>
            {item.title}
          </Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-sharp" size={16} color="#777" style={styles.locationIcon} />
            <Text style={styles.location}>{item.location || 'Unknown location'}</Text>
          </View>
          <Text numberOfLines={2} style={styles.description}>
            {item.description || 'No description available.'}
          </Text>
          <View style={styles.fundsRow}>
            <Text style={styles.fundRaised}>NZD {item.currentFunds.toLocaleString()}</Text>
            <Text style={styles.fundGoal}>/ NZD {item.goalFunds.toLocaleString()}</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { flex: item.currentFunds / item.goalFunds }]} />
          </View>
        </Card.Content>
        <Card.Actions style={styles.actions}>
          <Button mode="contained-tonal" onPress={onPress} compact>
            View Details
          </Button>
        </Card.Actions>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 8,
  },
  card: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  cover: {
    height: 180,
  },
  title: {
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationIcon: {
    marginRight: 6,
  },
  location: {
    color: '#555',
  },
  description: {
    color: '#555',
    marginBottom: 12,
  },
  fundsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  fundRaised: {
    fontWeight: '700',
  },
  fundGoal: {
    color: '#555',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E3E3E3',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    backgroundColor: '#6200ee',
  },
  actions: {
    justifyContent: 'flex-end',
  },
});
