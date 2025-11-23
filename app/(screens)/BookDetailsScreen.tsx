import { Ionicons } from "@expo/vector-icons";
import { RouteProp } from "@react-navigation/native";
import { useLocalSearchParams, useNavigation } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface BookDetailsScreenProps {
  route: RouteProp<{ params: { id: string } }, "params">;
  navigation: any;
}

export default function BookDetailsScreen() {
  const { id } = useLocalSearchParams();
  const navigation = useNavigation();



  // Здесь можно подставлять реальные данные с API
  const book = {
    id,
    title: "Маленький принц",
    author: "А. Де Сент-Экзюпери",
    imageUri:
      "https://i.pinimg.com/1200x/78/fc/0b/78fc0b6086b082a52f3c83c931ca4e27.jpg",
    available: true,
    genre: "Fiction",
    year: 2020,
    language: "English",
    publisher: "Penguin Books",
    pages: 304,
    description:
      "«Маленький принц» — это философская сказка-притча, написанная Антуаном де Сент-Экзюпери. Она затрагивает глубокие вопросы дружбы, любви и смысла жизни.",
  };

  return (
    <View style={styles.container}>
      {/* Хедер */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Назад к каталогу</Text>
        </TouchableOpacity>
      </View>

      {/* Основной скролл */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.topSection}>
          <Image source={{ uri: book.imageUri }} style={styles.bookImage} />

          <View style={{ flex: 1 }}>
            <Text style={styles.bookTitle}>{book.title}</Text>
            <Text style={styles.bookAuthor}>Автор: {book.author}</Text>

            <View
              style={[
                styles.statusBadge,
                { backgroundColor: book.available ? "#AACBA7" : "#B97676" },
              ]}
            >
              <Text style={styles.statusText}>
                {book.available ? "Доступна" : "Недоступна"}
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.reserveBtn}>
                      <Ionicons 
              name={"basket-outline"} 
              size={24}
              color={"#000000"} 
            />
          <Text style={styles.reserveBtnText}>Забронировать</Text>
        </TouchableOpacity>

        {/* Информация о книге */}
        <View style={styles.infoBlock}>
          <Text style={styles.blockTitle}>Информация о книге</Text>

          <InfoRow label="Жанр" value={book.genre} iconName="sparkles-outline" />
          <InfoRow label="Год издания" value={book.year} iconName="calendar-outline" />
          <InfoRow label="Язык" value={book.language} iconName="globe-outline" />
          <InfoRow label="Издательство" value={book.publisher} iconName="push-outline" />
          <InfoRow label="Страниц" value={book.pages} iconName="book-outline" />
        </View>

        {/* Описание */}
        <View style={styles.infoBlock}>
          <Text style={styles.blockTitle}>Описание</Text>
          <Text style={styles.description}>{book.description}</Text>
        </View>

        {/* Бронирование 
        <View style={styles.bookingBlock}>
          <Text style={styles.blockTitle}>Бронирование на 2 часа</Text>

          <Text style={styles.bookingText}>
            Добавьте книгу в корзину и забронируйте её для быстрого получения в
            библиотеке. Бронирование действует 2 часа.
          </Text>

          <View style={styles.howToBlock}>
            <Text style={styles.howTitle}>Как это работает:</Text>
            <Text style={styles.howStep}>1. Добавьте интересующую книгу в корзину</Text>
            <Text style={styles.howStep}>2. Подтвердите бронирование всех книг</Text>
            <Text style={styles.howStep}>3. Покажите код сотруднику библиотеки</Text>
            <Text style={styles.howStep}>4. Заберите книгу</Text>
          </View>
        </View>

        <View style={{ height: 90 }} /> */}
      </ScrollView>
    </View>
  );
};

/* ────────────────────────────── МЕЛКИЕ КОМПОНЕНТЫ ───────────────────────────── */

const InfoRow = ({
  label,
  value,
  iconName,
}: {
  label: string;
  value: any;
  iconName: string;
}) => (
  <View style={styles.infoRow}>
            <Ionicons 
              name={iconName} 
              size={20}
              color={"#888888"} 
            />
    <View>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

/* ────────────────────────────── СТИЛИ ───────────────────────────── */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#555555" },

  header: {
    padding: 16,
    backgroundColor: "#333333",
  },
  backText: {
    color: "#CDE6C9",
    fontSize: 16,
  },

  scrollContent: {
    padding: 16,
  },

  topSection: {
    flexDirection: "row",
    marginBottom: 16,
  },
  bookImage: {
    width: 140,
    height: 200,
    borderRadius: 10,
    marginRight: 16,
  },
  bookTitle: {
    fontSize: 26,
    fontWeight: "600",
    color: "#AAC0A7",
    marginBottom: 5,
  },
  bookAuthor: {
    fontSize: 16,
    color: "#888888",
    marginVertical: 6,
  },

  statusBadge: {
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginTop: 5,
    backgroundColor: "#AAC0A7",
  },
  statusText: {
    color: "#000",
    fontWeight: "400",
    fontSize: 12,
  },

reserveBtn: {
    backgroundColor: "#CDE6C9",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginVertical: 16,
    marginTop: 0,
    alignItems: "center",
    flexDirection: "row", // 👈 основное изменение
    justifyContent: "center", // выравнивание по центру
    gap: 8, // отступ между иконкой и текстом
},
  reserveBtnText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "600",
  },

  infoBlock: {
    backgroundColor: "#2F2F2F",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  blockTitle: {
    color: "#CDE6C9",
    fontSize: 18,
    fontWeight: "500",
    marginBottom: 12,
  },
  description: {
    color: "#888888",
    lineHeight: 20,
    fontSize: 16,
    marginTop: -5,
  },
  infoRow: {
    flexDirection: "row",
    marginBottom: 10,
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  infoLabel: {
    color: "#888888",
    fontSize: 16,
    marginLeft: 10,
    marginBottom: 3,
  },
  infoValue: {
    color: "#AAC0A7",
    fontSize: 18,
    marginLeft: 10,
    marginBottom: 3,
  },

  bookingBlock: {
    backgroundColor: "#2F2F2F",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  bookingText: {
    color: "#888888",
    marginTop: 8,
  },

  howToBlock: {
    backgroundColor: "#2F2F2F",
    padding: 12,
    borderRadius: 10,
    marginTop: 12,
  },
  howTitle: {
    fontWeight: "600",
    marginBottom: 4,
    color: "#888888",
  },
  howStep: {
    color: "#888888",
    marginTop: 3,
  },
});
