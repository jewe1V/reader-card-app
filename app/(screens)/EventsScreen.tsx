// app/(tabs)/events.tsx
import { EventCard } from '@/components/EventCard';
import { Event } from '@/types/event';
import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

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

export default function EventsScreen() {
  const router = useRouter();

  const handleEventPress = (id: string) => {
    router.push({
      pathname: '/(screens)/EventDetailScreen',
      params: { id }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>События</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {events.map((event) => (
          <EventCard 
            key={event.id} 
            event={event} 
            onPress={() => handleEventPress(event.id)}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#4A4A4A' },
  header: { padding: 20, backgroundColor: '#636363', borderBottomColor: '#636363', borderBottomWidth: 1 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#AAC0A7' },
});