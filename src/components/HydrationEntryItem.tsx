import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HydrationEntry } from '../models/HydrationEntry';
import { formatTime } from '../utils/dateUtils';

interface HydrationEntryItemProps {
  entry: HydrationEntry;
  onDelete: (id: string) => void;
}

const HydrationEntryItem: React.FC<HydrationEntryItemProps> = ({
  entry,
  onDelete
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.amountContainer}>
          <Text style={styles.amount}>{entry.amount}ml</Text>
          <Text style={styles.time}>{formatTime(entry.timestamp)}</Text>
        </View>
        {entry.note && (
          <Text style={styles.note}>{entry.note}</Text>
        )}
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(entry.id)}
      >
        <Ionicons name="trash-outline" size={20} color="#FF6B6B" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 5,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  content: {
    flex: 1,
  },
  amountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  time: {
    fontSize: 14,
    color: '#666',
  },
  note: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
    fontStyle: 'italic',
  },
  deleteButton: {
    padding: 5,
    marginLeft: 10,
  },
});

export default HydrationEntryItem;
