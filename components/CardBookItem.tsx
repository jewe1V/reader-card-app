// components/CartBookItem.tsx
import { Trash2 } from 'lucide-react-native';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  title: string;
  author: string;
  coverUrl: string;
  genre: string;
  year: number;
  pages: number;
  onRemove?: () => void;
};

export default function CartBookItem({
  title,
  author,
  coverUrl,
  genre,
  year,
  pages,
  onRemove,
}: Props) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: coverUrl }} style={styles.cover} />

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        <Text style={styles.author}>{author}</Text>

        <View style={styles.tags}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{genre}</Text>
          </View>
          <View style={[styles.tag, styles.yearTag]}>
            <Text style={styles.yearText}>{year}</Text>
          </View>
        </View>

        <Text style={styles.pages}>{pages} стр.</Text>
      </View>

      <TouchableOpacity onPress={onRemove} style={styles.removeButton}>
        <Trash2 size={20} color="#999" />
      </TouchableOpacity>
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
    alignItems: 'center',
  },
  cover: {
    width: 80,
    height: 120,
    borderRadius: 12,
    backgroundColor: '#444',
  },
  info: {
    flex: 1,
    marginLeft: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  author: {
    fontSize: 15,
    color: '#ccc',
    marginBottom: 8,
  },
  tags: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  tag: {
    backgroundColor: '#444',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  tagText: {
    color: '#aaa',
    fontSize: 13,
  },
  yearTag: {
    backgroundColor: '#c8e6c9',
  },
  yearText: {
    color: '#1b5e20',
    fontSize: 13,
    fontWeight: '600',
  },
  pages: {
    color: '#aaa',
    fontSize: 14,
  },
  removeButton: {
    padding: 8,
  },
});