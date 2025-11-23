import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface BookCardProps {
  id: string;
  title: string;
  author: string;
  imageUri: string;
  rating: number;         // ← новый проп
  onPress: (id: string) => void;
}

export const BookCard: React.FC<BookCardProps> = ({
  id,
  title,
  author,
  imageUri,
  rating,
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(id)}>
      <Image source={{ uri: imageUri }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>{title}</Text>

        <Text style={styles.author}>{author}</Text>

        <View style={styles.ratingRow}>
          <Ionicons 
              name={"star"} 
              size={12}
              color={"#AAC0A7"} 
            />
          <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: "#2F2F2F",
    borderRadius: 12,
    overflow: "hidden",
    marginHorizontal: "1%",
    marginBottom: 12,
  },
  image: {
    width: "100%",
    height: 240,
  },
  content: {
    padding: 12,
    flex: 1,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#AAC0A7",
    marginBottom: 8,
  },
  author: {
    fontSize: 12,
    color: "#888888",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  star: {
    fontSize: 14,
    marginRight: 4,
    color: "#FFD700",
  },
  ratingText: {
    fontSize: 12,
    color: "#CCCCCC",
    fontWeight: "600",
    marginLeft: 5,
  },
});
