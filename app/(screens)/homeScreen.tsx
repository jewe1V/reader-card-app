import { BookCard } from '@/components/BookCard';
import UserQR from '@/components/UserQR';
import { mockBooks } from '@/mocks/mockbooks';
import { useRouter } from 'expo-router';
import React, { FC } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

interface HomeScreenProps {}

const userID = "LIB14-2014-1092";

export const HomeScreen: FC<HomeScreenProps> = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Главная</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.sectionTitle}>Ваш читательский билет</Text>

        <View style={styles.qrContainer}>
          <UserQR userId={userID}/>
        </View>

        <Text style={styles.qrId}>ID: LIB14-2024-5892</Text>

        <Text style={[styles.sectionTitle, { marginTop: 28 }]}>Рекомендации</Text>

        <View style={styles.row}>
            {mockBooks.map(_ => (
                <BookCard 
                    key={_.id}
                    id={_.id}
                    title={_.title}
                    author={_.author}
                    imageUri={_.imageUri}
                    rating={_.rating}
                    onPress={(id) => router.push({pathname: '/(screens)/BookDetailsScreen/', params: {id: _.id}})}
                />
            ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#666' },
  header: {
    backgroundColor: '#5a5a5a',
    paddingVertical: 18,
    paddingHorizontal: 16,
  },
  headerText: { fontSize: 28, color: '#c7dccb', fontWeight: '600' },
  scroll: {
    padding: 18,
  },
  sectionTitle: {
    textAlign: 'center',
    color: '#c7dccb',
    fontSize: 18,
    marginBottom: 12,
  },
  qrContainer: {
    alignSelf: 'center',
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 18,
  },
  qr: { width: 260, height: 260 },
  qrId: {
    textAlign: 'center',
    marginTop: 10,
    color: '#d0d0d0',
  },
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: 12,
    },
  card: {
    width: '48%',
    backgroundColor: '#2b2b2b',
    borderRadius: 12,
    paddingBottom: 12,
  },
  navItem: {
    color: '#aaa',
    fontSize: 16,
  },
  active: {
    color: '#c7dccb',
  },
});