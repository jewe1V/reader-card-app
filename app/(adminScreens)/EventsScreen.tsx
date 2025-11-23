// app/(admin)/events.tsx
import { useRouter } from 'expo-router';
import { ArrowLeft, Clock, Edit2, MapPin, Plus, Trash2, Users } from 'lucide-react-native';
import { useState } from 'react';
import {
    Modal,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

type Event = {
  id: string;
  date: string; // "25 НОЯБ."
  title: string;
  time: string;
  location: string;
  participants: number;
  description: string;
  isPast?: boolean;
};

export default function AdminEventsScreen() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [isRegistrationRequired, setIsRegistrationRequired] = useState(true);
  const [isLimitedSeats, setIsLimitedSeats] = useState(false);
  const [notifyUsers, setNotifyUsers] = useState(true);

  // Мок-данные
  const upcomingEvents: Event[] = [
    {
      id: '1',
      date: '25 НОЯБ.',
      title: 'Digital Literacy Workshop',
      time: '2:00 PM – 4:00 PM',
      location: 'Community Room A',
      participants: 4,
      description: 'Learn essential digital skills including internet safety, email management...',
    },
    {
      id: '2',
      date: '28 НОЯБ.',
      title: 'Author Meet & Greet: Local Writers',
      time: '6:00 PM – 8:00 PM',
      location: 'Main Hall',
      participants: 3,
      description: 'Meet local authors and learn about their writing process.',
    },
  ];

  const pastEvents: Event[] = [
    {
      id: '3',
      date: '22.11.2025',
      title: 'Kids Story Time',
      participants: 3,
      isPast: true,
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Мероприятия</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setModalVisible(true)}
        >
          <Plus size={24} color="#1b5e20" />
          <Text style={styles.addButtonText}>Создать мероприятие</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Upcoming */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Предстоящие мероприятия</Text>
          <Text style={styles.sectionCount}>{upcomingEvents.length}</Text>
        </View>

        {upcomingEvents.map((event) => (
          <View key={event.id} style={styles.eventCard}>
            <View style={styles.eventDate}>
              <Text style={styles.eventDateText}>{event.date}</Text>
            </View>
            <View style={styles.eventInfo}>
              <Text style={styles.eventTitle}>{event.title}</Text>
              <View style={styles.eventRow}>
                <Clock size={16} color="#aaa" />
                <Text style={styles.eventMeta}>{event.time}</Text>
              </View>
              <View style={styles.eventRow}>
                <MapPin size={16} color="#aaa" />
                <Text style={styles.eventMeta}>{event.location}</Text>
              </View>
              <View style={styles.eventRow}>
                <Users size={16} color="#aaa" />
                <Text style={styles.eventMeta}>{event.participants} участников</Text>
              </View>
              <Text style={styles.eventDesc} numberOfLines={3}>
                {event.description}
              </Text>
            </View>
            <View style={styles.eventActions}>
              <TouchableOpacity>
                <Edit2 size={20} color="#ccc" />
              </TouchableOpacity>
              <TouchableOpacity style={{ marginTop: 12 }}>
                <Trash2 size={20} color="#ff6b6b" />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Past */}
        <View style={[styles.section, { marginTop: 32 }]}>
          <Text style={styles.sectionTitle}>Прошедшие мероприятия</Text>
          <Text style={styles.sectionCount}>{pastEvents.length}</Text>
        </View>

        {pastEvents.map((event) => (
          <View key={event.id} style={styles.pastEventCard}>
            <Text style={styles.pastEventTitle}>{event.title}</Text>
            <Text style={styles.pastEventDate}>{event.date}</Text>
            <Text style={styles.pastEventParticipants}>
              {event.participants} участников
            </Text>
            <TouchableOpacity style={styles.deletePast}>
              <Trash2 size={18} color="#ff6b6b" />
            </TouchableOpacity>
          </View>
        ))}

        {/* Stats */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Всего мероприятий</Text>
            <Text style={styles.statValue}>4</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Предстоящих</Text>
            <Text style={styles.statValue}>3</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Участников</Text>
            <Text style={styles.statValue}>14</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>В этом месяце</Text>
            <Text style={styles.statValue}>3</Text>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Modal — Создание мероприятия */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Создать новое мероприятие</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.closeButton}>×</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={{ maxHeight: '80%' }}>
              <Text style={styles.label}>Название мероприятия *</Text>
              <TextInput style={styles.input} placeholder="Введите название мероприятия" placeholderTextColor="#777" />

              <Text style={styles.label}>Дата *</Text>
              <TextInput style={styles.input} placeholder="Например: 25 Ноября, 2025" placeholderTextColor="#777" />

              <Text style={styles.label}>Время *</Text>
              <TextInput style={styles.input} placeholder="Например: 14:00 – 16:00" placeholderTextColor="#777" />

              <Text style={styles.label}>Место проведения *</Text>
              <TextInput style={styles.input} placeholder="Например: Главный зал" placeholderTextColor="#777" />

              <Text style={styles.label}>Описание *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Подробное описание мероприятия"
                placeholderTextColor="#777"
                multiline
                numberOfLines={4}
              />

              <Text style={styles.label}>Дополнительные настройки</Text>
              <View style={styles.checkboxRow}>
                <Switch value={isRegistrationRequired} onValueChange={setIsRegistrationRequired} trackColor={{ true: '#c8e6c9' }} />
                <Text style={styles.checkboxLabel}>Требуется регистрация</Text>
              </View>
              <View style={styles.checkboxRow}>
                <Switch value={isLimitedSeats} onValueChange={setIsLimitedSeats} trackColor={{ true: '#c8e6c9' }} />
                <Text style={styles.checkboxLabel}>Ограниченное количество мест</Text>
              </View>
              <View style={styles.checkboxRow}>
                <Switch value={notifyUsers} onValueChange={setNotifyUsers} trackColor={{ true: '#c8e6c9' }} />
                <Text style={styles.checkboxLabel}>Отправить уведомление читателям</Text>
              </View>
            </ScrollView>

            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelBtnText}>Отмена</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.createBtn}>
                <Text style={styles.createBtnText}>Создать</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#1e1e1e',
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#c8e6c9',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  addButtonText: { color: '#1b5e20', fontWeight: '600', marginLeft: 6 },

  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#fff' },
  sectionCount: { color: '#aaa' },

  eventCard: {
    flexDirection: 'row',
    backgroundColor: '#2d2d2d',
    marginHorizontal: 20,
    marginTop: 12,
    borderRadius: 16,
    padding: 16,
  },
  eventDate: {
    backgroundColor: '#c8e6c9',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  eventDateText: { color: '#1b5e20', fontWeight: 'bold' },
  eventInfo: { flex: 1, marginLeft: 16 },
  eventTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  eventRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  eventMeta: { color: '#aaa', marginLeft: 8, fontSize: 14 },
  eventDesc: { color: '#ccc', lineHeight: 20, marginTop: 8 },
  eventActions: { justifyContent: 'center' },

  pastEventCard: {
    backgroundColor: '#2a2a2a',
    marginHorizontal: 20,
    marginTop: 12,
    borderRadius: 16,
    padding: 16,
    position: 'relative',
  },
  pastEventTitle: { color: '#ccc', fontSize: 16, fontWeight: '600' },
  pastEventDate: { color: '#888', marginTop: 4 },
  pastEventParticipants: { color: '#888', marginTop: 8 },
  deletePast: { position: 'absolute', top: 16, right: 16 },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 16,
    marginTop: 32,
    gap: 12,
  },
  statCard: {
    backgroundColor: '#2d2d2d',
    borderRadius: 16,
    padding: 16,
    width: '48%',
  },
  statLabel: { color: '#aaa', fontSize: 14 },
  statValue: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginTop: 4 },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1e1e1e',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  closeButton: { fontSize: 32, color: '#aaa' },

  label: { color: '#fff', marginBottom: 8, fontSize: 16 },
  input: {
    backgroundColor: '#333',
    color: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  textArea: { height: 100, textAlignVertical: 'top' },

  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  checkboxLabel: { color: '#ccc', marginLeft: 12, fontSize: 15 },

  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#333',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginRight: 12,
  },
  cancelBtnText: { color: '#ccc', fontWeight: '600' },
  createBtn: {
    flex: 1,
    backgroundColor: '#c8e6c9',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  createBtnText: { color: '#1b5e20', fontWeight: '600', fontSize: 16 },
});