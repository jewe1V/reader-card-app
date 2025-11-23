// app/(admin)/index.tsx
import { useRouter } from 'expo-router';
import { Calendar, ChevronRight, QrCode, Users } from 'lucide-react-native';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function AdminDashboard() {
  const router = useRouter();

  const menuItems = [
    {
      icon: QrCode,
      title: 'Сканировать QR-код',
      subtitle: 'Выдача книг',
      route: '/(adminScreens)/ScanScreen',
    },
    {
      icon: Calendar,
      title: 'Управление мероприятиями',
      subtitle: 'Создание и редактирование библиотечных мероприятий',
      route: '/admin/events',
    },
    {
      icon: Users,
      title: 'Управление учетными записями',
      subtitle: 'Просмотр и управление аккаунтами читателей',
      route: '/admin/users',
    },
  ];

  const stats = [
    { label: 'Всего книг', value: '2,345' },
    { label: 'Выдано', value: '187' },
    { label: 'Читателей', value: '1,523' },
    { label: 'Мероприятий', value: '12' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Панель</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity
                key={index}
                style={styles.menuCard}
                onPress={() => router.push(item.route)}
              >
                <View style={styles.menuLeft}>
                  <View style={styles.iconWrapper}>
                    <Icon size={28} color="#ccc" />
                  </View>
                  <View style={styles.menuText}>
                    <Text style={styles.menuTitle}>{item.title}</Text>
                    <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                  </View>
                </View>
                <ChevronRight size={24} color="#999" />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Quick Stats */}
        <Text style={styles.statsTitle}>Быстрая статистика</Text>
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#1e1e1e',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },

  menuSection: {
    marginTop: 20,
    paddingHorizontal: 16,
    gap: 12,
  },
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2d2d2d',
    borderRadius: 20,
    padding: 20,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconWrapper: {
    width: 56,
    height: 56,
    backgroundColor: '#3a3a3a',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: 14,
    color: '#aaa',
    lineHeight: 20,
  },

  statsTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginLeft: 20,
    marginTop: 32,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
  },
  statCard: {
    backgroundColor: '#2d2d2d',
    borderRadius: 16,
    padding: 20,
    width: '48%',
    minHeight: 100,
  },
  statLabel: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
});