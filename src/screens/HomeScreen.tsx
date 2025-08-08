import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TextInput,
  TouchableOpacity,
  Modal,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProgressCircle from '../components/ProgressCircle';
import QuickAddButton from '../components/QuickAddButton';
import HydrationEntryItem from '../components/HydrationEntryItem';
import { HydrationService } from '../services/HydrationService';
import { DailyHydration, HydrationStats } from '../models/HydrationEntry';

const HomeScreen: React.FC = () => {
  const [todayData, setTodayData] = useState<DailyHydration | null>(null);
  const [stats, setStats] = useState<HydrationStats | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [customAmount, setCustomAmount] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const hydrationService = HydrationService.getInstance();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [today, statsData] = await Promise.all([
        hydrationService.getTodayData(),
        hydrationService.getStats()
      ]);
      setTodayData(today);
      setStats(statsData);
    } catch (error) {
      console.error('Veriler yüklenemedi:', error);
      Alert.alert('Hata', 'Veriler yüklenirken bir hata oluştu.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAdd = async (amount: number) => {
    try {
      await hydrationService.addHydrationEntry(amount);
      await loadData();
    } catch (error) {
      console.error('Su eklenemedi:', error);
      Alert.alert('Hata', 'Su eklenirken bir hata oluştu.');
    }
  };

  const handleCustomAdd = async () => {
    const amount = parseInt(customAmount);
    if (!amount || amount <= 0) {
      Alert.alert('Hata', 'Geçerli bir miktar girin.');
      return;
    }

    try {
      await hydrationService.addHydrationEntry(amount, customNote);
      setIsModalVisible(false);
      setCustomAmount('');
      setCustomNote('');
      await loadData();
    } catch (error) {
      console.error('Su eklenemedi:', error);
      Alert.alert('Hata', 'Su eklenirken bir hata oluştu.');
    }
  };

  const handleDeleteEntry = async (id: string) => {
    Alert.alert(
      'Kayıt Sil',
      'Bu kaydı silmek istediğinizden emin misiniz?',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: async () => {
            try {
              await hydrationService.deleteEntry(id);
              await loadData();
            } catch (error) {
              console.error('Kayıt silinemedi:', error);
              Alert.alert('Hata', 'Kayıt silinirken bir hata oluştu.');
            }
          },
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Yükleniyor...</Text>
      </View>
    );
  }

  if (!todayData || !stats) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Veriler yüklenemedi</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Su Takibi</Text>
          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => Alert.alert('Ayarlar', 'Ayarlar özelliği yakında gelecek!')}
          >
            <Ionicons name="settings-outline" size={24} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Progress Circle */}
        <View style={styles.progressContainer}>
          <ProgressCircle
            percentage={stats.todayPercentage}
            current={stats.todayTotal}
            goal={stats.todayGoal}
          />
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Haftalık Ortalama</Text>
            <Text style={styles.statValue}>{Math.round(stats.weeklyAverage)}ml</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Aylık Ortalama</Text>
            <Text style={styles.statValue}>{Math.round(stats.monthlyAverage)}ml</Text>
          </View>
        </View>

        {/* Quick Add Buttons */}
        <View style={styles.quickAddContainer}>
          <Text style={styles.sectionTitle}>Hızlı Ekle</Text>
          <View style={styles.buttonRow}>
            <QuickAddButton amount={200} onPress={handleQuickAdd} />
            <QuickAddButton amount={300} onPress={handleQuickAdd} />
            <QuickAddButton amount={500} onPress={handleQuickAdd} />
          </View>
          <View style={styles.buttonRow}>
            <QuickAddButton amount={1000} onPress={handleQuickAdd} />
            <TouchableOpacity
              style={styles.customButton}
              onPress={() => setIsModalVisible(true)}
            >
              <Text style={styles.customButtonText}>Özel Miktar</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Today's Entries */}
        <View style={styles.entriesContainer}>
          <Text style={styles.sectionTitle}>Bugünkü Kayıtlar</Text>
          {todayData.entries.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="water-outline" size={48} color="#CCC" />
              <Text style={styles.emptyText}>Henüz su eklenmemiş</Text>
            </View>
          ) : (
            todayData.entries
              .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
              .map((entry) => (
                <HydrationEntryItem
                  key={entry.id}
                  entry={entry}
                  onDelete={handleDeleteEntry}
                />
              ))
          )}
        </View>
      </ScrollView>

      {/* Custom Amount Modal */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Özel Miktar Ekle</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Miktar (ml)"
              value={customAmount}
              onChangeText={setCustomAmount}
              keyboardType="numeric"
            />
            
            <TextInput
              style={styles.input}
              placeholder="Not (opsiyonel)"
              value={customNote}
              onChangeText={setCustomNote}
              multiline
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setIsModalVisible(false);
                  setCustomAmount('');
                  setCustomNote('');
                }}
              >
                <Text style={styles.cancelButtonText}>İptal</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.modalButton, styles.addButton]}
                onPress={handleCustomAdd}
              >
                <Text style={styles.addButtonText}>Ekle</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollContent: {
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: '#FF6B6B',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  settingsButton: {
    padding: 5,
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  quickAddContainer: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  customButton: {
    backgroundColor: '#FF9800',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    minWidth: 120,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  customButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  entriesContainer: {
    marginBottom: 20,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: 'white',
    borderRadius: 15,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginTop: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    width: '80%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#F5F5F5',
  },
  addButton: {
    backgroundColor: '#2196F3',
  },
  cancelButtonText: {
    color: '#666',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  addButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
