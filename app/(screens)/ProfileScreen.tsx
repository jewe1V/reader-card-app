// app/(tabs)/profile.tsx
import { useRouter } from 'expo-router';
import { IdCard, LogOut, Mail } from 'lucide-react-native';
import { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import BorrowedBookItem from '../../components/BorrowedBookItem';

export default function ProfileScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'issued' | 'favorites'>('issued');

  const issuedBooks = [
    {
      id: '1',
      title: 'Project Hail Mary',
      coverUrl: 'https://i.imgur.com/9j3K8xL.jpeg',
      dueDate: '5 Дек, 2025',
      status: 'renewable' as const,
    },
    {
      id: '2',
      title: 'Educated',
      coverUrl: 'https://i.imgur.com/6z3v9xP.jpeg',
      dueDate: '30 Ноя, 2025',
      status: 'expired' as const,
    },
        {
      id: '2',
      title: 'Educated',
      coverUrl: 'https://i.imgur.com/6z3v9xP.jpeg',
      dueDate: '30 Ноя, 2025',
      status: 'expired' as const,
    },
        {
      id: '2',
      title: 'Educated',
      coverUrl: 'https://i.imgur.com/6z3v9xP.jpeg',
      dueDate: '30 Ноя, 2025',
      status: 'expired' as const,
    },
  ];

  const favoriteBooks: any[] = [];

  const booksToShow = activeTab === 'issued' ? issuedBooks : favoriteBooks;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Профиль</Text>
      </View>

      {/* Весь контент без скролла */}
      <View style={{ flex: 1 }}>
        {/* User Card */}
        <View style={styles.userCard}>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>Иванов Иван Иванович</Text>
            <Text style={styles.userStatus}>Участник с 2025 года</Text>

            <View style={styles.userDetails}>
              <View style={styles.detailRow}>
                <IdCard size={18} color="#aaa" />
                <Text style={styles.detailText}>ID: LIB14-2024-5892</Text>
              </View>
              <View style={styles.detailRow}>
                <Mail size={18} color="#aaa" />
                <Text style={styles.detailText}>ivanov_ivan@mail.ru</Text>
              </View>
            </View>
          </View>

          <View style={styles.qrContainer}>
            <Image
              source={{
                uri:
                  'https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=LIB14-2024-5892',
              }}
              style={styles.qrCode}
            />
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'issued' && styles.activeTab]}
            onPress={() => setActiveTab('issued')}
          >
            <Text
              style={[styles.tabText, activeTab === 'issued' && styles.activeTabText]}
            >
              Было выдано
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'favorites' && styles.activeTab]}
            onPress={() => setActiveTab('favorites')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'favorites' && styles.activeTabText,
              ]}
            >
              Избранное
            </Text>
          </TouchableOpacity>
        </View>

        {/* Scroll только для списка книг */}
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
          {booksToShow.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>
                {activeTab === 'issued'
                  ? 'У вас пока нет выданных книг'
                  : 'Избранное пусто'}
              </Text>
            </View>
          ) : (
            booksToShow.map((book) => (
              <BorrowedBookItem key={book.id} {...book} />
            ))
          )}
        </ScrollView>
      </View>

      {/* Logout Button — всегда внизу */}
      <TouchableOpacity
        style={styles.logoutButtonFixed}
        onPress={() => router.replace('/login')}
      >
        <LogOut size={20} color="#ff6b6b" />
        <Text style={styles.logoutText}>Выйти</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },

  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: '#1e1e1e',
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },

  userCard: {
    flexDirection: 'row',
    backgroundColor: '#2d2d2d',
    margin: 16,
    marginTop: 20,
    borderRadius: 20,
    padding: 20,
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  userInfo: { flex: 1 },

  userName: {
    fontSize: 22,
    fontWeight: '600',
    color: '#c8e6c9',
    marginBottom: 4,
    width: '80%',
  },

  userStatus: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 16,
    marginTop: 4,
  },

  userDetails: { gap: 12 },

  detailRow: { flexDirection: 'row', alignItems: 'center' },

  detailText: { color: '#ccc', marginLeft: 10, fontSize: 15 },

  qrContainer: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 12,
  },

  qrCode: { width: 90, height: 90 },

  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#2d2d2d',
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 30,
    padding: 6,
  },

  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
  },

  activeTab: {
    backgroundColor: '#c8e6c9',
  },

  tabText: {
    fontSize: 15,
    color: '#aaa',
    fontWeight: '600',
  },

  activeTabText: {
    color: '#1b5e20',
  },

  emptyState: {
    alignItems: 'center',
    marginTop: 40,
  },

  emptyText: {
    color: '#777',
    fontSize: 16,
  },

  logoutButtonFixed: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: '#2d2d2d',
    paddingVertical: 18,
    borderRadius: 16,
  },

  logoutText: {
    color: '#ff6b6b',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 12,
  },
});
