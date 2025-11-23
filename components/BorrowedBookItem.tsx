// components/BorrowedBookItem.tsx
import { Calendar, RefreshCw } from 'lucide-react-native';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  title: string;
  coverUrl: string;
  dueDate: string;
  status: 'active' | 'expired' | 'renewable';
};

export default function BorrowedBookItem({ title, coverUrl, dueDate, status }: Props) {
  const isRenewable = status === 'renewable';
  const isExpired = status === 'expired';

  return (
    <View style={styles.container}>
      <Image source={{ uri: coverUrl }} style={styles.cover} />

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>

        <View style={styles.dateRow}>
          <Calendar size={16} color="#aaa" />
          <Text style={styles.dateText}>До: {dueDate}</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.statusButton,
            isRenewable && styles.renewableButton,
            isExpired && styles.expiredButton,
          ]}
          disabled={!isRenewable}
        >
          {isRenewable ? (
            <>
              <RefreshCw size={16} color="#999" />
              <Text style={styles.renewableText}>Продлить</Text>
            </>
          ) : (
            <Text style={[styles.statusText, isExpired && styles.expiredText]}>
              {isExpired ? 'Продлено' : 'Продлено'}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#2d2d2d',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
  },
  cover: {
    width: 80,
    height: 110,
    borderRadius: 12,
    backgroundColor: '#444',
  },
  info: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  dateText: {
    color: '#aaa',
    marginLeft: 6,
    fontSize: 14,
  },
  statusButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3a3a3a',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  renewableButton: {
    backgroundColor: '#444',
  },
  expiredButton: {
    backgroundColor: '#333',
  },
  renewableText: {
    color: '#ccc',
    marginLeft: 6,
    fontSize: 14,
  },
  statusText: {
    color: '#777',
    fontSize: 14,
  },
  expiredText: {
    color: '#666',
  },
});