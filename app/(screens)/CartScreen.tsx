import CardBookItem from '@/components/CardBookItem';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { MapPin, ShoppingCart } from 'lucide-react-native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const booksInCart = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    coverUrl: 'https://i.imgur.com/8t8zZ2F.jpeg',
    genre: 'Fiction',
    year: 2020,
    pages: 304,
    rating: 4.1,
  },
];

export default function CartScreen() {
  const router = useRouter();
  const totalBooks = booksInCart.length;
  const reservationTime = '1 час';

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <View style={styles.cartIcon}>
            <ShoppingCart size={24} color="#000" />
          </View>
          <View>
            <Text style={styles.headerTitle}>Моя корзина</Text>
          <Text style={styles.booksCount}>{totalBooks} книга{totalBooks > 1 ? 'и' : ''}</Text>
          </View>
          
        </View>

        
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
             <Ionicons name="timer-outline" size={20} color="#aaa" />
            <View style={{ display: 'flex', marginLeft: 12 }}>
              <Text style={styles.infoTitle}>Бронирование на 2 часа</Text>
              <Text style={styles.infoText}>
                После подтверждения у вас будет 2 часа, чтобы забрать книги
              </Text>
            </View>
          </View>

          <View style={[styles.infoRow, { marginTop: 20 }]}>
            <MapPin size={20} color="#aaa" />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.infoTitle}>Пункт выдачи</Text>
              <Text style={styles.infoText}>
                Городская библиотека #14, стойка информации
              </Text>
            </View>
          </View>
        </View>

        {/* Books List */}
        {booksInCart.map((book) => (
          <CardBookItem key={book.id} {...book} onRemove={() => console.log('remove', book.id)} />
        ))}

        {/* Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Всего книг:</Text>
            <Text style={styles.summaryValue}>{totalBooks}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Срок бронирования:</Text>
            <Text style={styles.summaryValue}>{reservationTime}</Text>
          </View>
                  <View style={styles.howItWorks}>
          <Text style={styles.howTitle}>Как это работает:</Text>
          <Text style={styles.howText}>
            1. Добавьте книги в корзину{'\n'}
            2. Покажите QR-коды сотруднику библиотеки{'\n'}
            3. Заберите свои книги
          </Text>
        </View>
        </View>
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#636363' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#2A2A2A',
    borderBottomColor: '#4A4A4A',
  },
  titleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  cartIcon: {
    backgroundColor: '#c8e6c9',
    padding: 12,
    borderRadius: 30,
    marginRight: 12,
  },
  headerTitle: { fontSize: 18, fontWeight: '400', color: '#AAC0A7' },
  booksCount: { color: '#aaa', fontSize: 16 },

  infoCard: {
    backgroundColor: '#4A4A4A',
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 12,
    padding: 20,
    borderRadius: 16,
  },
infoRow: { 
  flexDirection: 'row', 
  alignItems: 'flex-start',
  flex: 1 
  
},
infoTitle: { 
  color: '#AAC0A7', 
  fontSize: 16, 
  fontWeight: '400', 
  marginBottom: 12,
},
infoText: { 
  color: '#aaa', 
  fontSize: 14, 
  lineHeight: 20,
  width: '70%', // фиксированная ширина для текста
  flexWrap: 'wrap'
},
  summaryCard: {
    backgroundColor: '#2d2d2d',
    marginHorizontal: 16,
    marginVertical: 12,
    padding: 20,
    borderRadius: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  summaryLabel: { color: '#AAC0A7', fontSize: 16 },
  summaryValue: { color: '#fff', fontSize: 16, fontWeight: '600' },

  howItWorks: {
    backgroundColor: '#2d2d2d',
    marginTop: 20,
    borderRadius: 16,
  },
  howTitle: { color: '#fff', fontSize: 18, fontWeight: '600', marginBottom: 12 },
  howText: { color: '#ccc', fontSize: 15, lineHeight: 22 },
});