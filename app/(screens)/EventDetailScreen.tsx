import { Event } from '@/types/event';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const getEventById = (id: string): Event | undefined => {
  const events: Event[] = [
    {
      id: '1',
      date: '25',
      title: 'Писательские практики: Внешность персонажа',
      time: '19:00',
      address: 'ул. Мамина-Сибирска, 193',
      description: 'Писательские практики — это новый формат занятий по писательскому мастерству. Одна тема — одно занятие — 100% практики.\n\nЗанятия подходят тем, кто уже пишет, тем, кто только планирует перенести историю из головы «на бумагу» и тем, кто нет-нет да и задумывается о том, чтобы черкнуть пару слов в блоге или на салфетке в кафе.',
    },
    {
      id: '2',
      date: '28',
      title: 'Китайский для всех',
      time: '17:30',
      address: 'ул. Мамина-Сибирска, 193',
      description: 'В октябре в БЦЕ открывается новый сезон встреч с китайским языком в компании опытного преподавателя Хуана Синьлиня.',
      isRegistered: true,
    },
    {
      id: '3',
      date: '28',
      title: 'Китайский для всех',
      time: '17:30',
      address: 'ул. Мамина-Сибирска, 193',
      description: 'В октябре в БЦЕ открывается новый сезон встреч с китайским языком в компании опытного преподавателя Хуана Синьлиня.',
      isRegistered: true,
    },
  ];
  return events.find(event => event.id === id);
};

const EventDetailScreen = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>(); // 👈 получаем параметры через useLocalSearchParams
  
  // Получаем событие по ID
  const event = getEventById(id);

  // Если событие не найдено
  if (!event) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={28} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={styles.centerContent}>
          <Text style={styles.errorText}>Событие не найдено</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={{ height: 20 }} />
        <Text style={styles.title}>{event.title}</Text>

        <View style={styles.infoRow}>
          <Ionicons name="calendar-outline" size={20} color="#e0e0e0" style={styles.icon} />
          <Text style={styles.infoText}>
            Четверг, 25 Ноября, 2025
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="time-outline" size={20} color="#e0e0e0" style={styles.icon} />
          <Text style={styles.infoText}>{event.time}</Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={20} color="#e0e0e0" style={styles.icon} />
          <Text style={styles.infoText}>{event.address}</Text>
        </View>

        <Text style={styles.sectionTitle}>О встрече</Text>
        <Text style={styles.description}>{event.description}</Text>

        <TouchableOpacity style={styles.registerButton}>
          <Text style={styles.registerButtonText}>
            {event.isRegistered ? 'Отменить регистрацию' : 'Зарегистрироваться'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: {
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#636363',
  },
  content: {
    padding: 20,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: '#fff',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#AAC0A7',
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  icon: {
    marginRight: 12,
  },
  infoText: {
    fontSize: 17,
    color: '#e0e0e0',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginTop: 32,
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#ddd',
  },
  registerButton: {
    marginTop: 40,
    backgroundColor: '#c8e6c9',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  registerButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1b5e20',
  },
});

export default EventDetailScreen;