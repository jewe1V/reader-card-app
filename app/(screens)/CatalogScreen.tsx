import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { BookCard } from '@/components/BookCard';
import { mockBooks } from '@/mocks/mockbooks';

// Основной компонент каталога
const CatalogScreen = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('all');
    const [books] = useState(mockBooks);

    const filteredBooks = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            book.author.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = selectedFilter === 'all' || 
                            (selectedFilter === 'available' && book.available);
        return matchesSearch && matchesFilter;
    });

    const handleBookPress = (id) => {
        // Навигация к деталям книги
        console.log('Navigate to book:', id);
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            
            {/* Заголовок */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Каталог</Text>
            </View>

            {/* Поиск */}
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Искать книги, авторов..."
                    placeholderTextColor="#999"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
                 <View style={styles.filterContainer}>
                <TouchableOpacity
                    style={[
                        styles.filterButton,
                        selectedFilter === 'all' && styles.filterButtonActive
                    ]}
                    onPress={() => setSelectedFilter('all')}
                >
                    <Text style={[
                        styles.filterText,
                        selectedFilter === 'all' && styles.filterTextActive
                    ]}>
                        Все
                    </Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                    style={[
                        styles.filterButton,
                        selectedFilter === 'available' && styles.filterButtonActive
                    ]}
                    onPress={() => setSelectedFilter('available')}
                >
                    <Text style={[
                        styles.filterText,
                        selectedFilter === 'available' && styles.filterTextActive
                    ]}>
                        Доступно
                    </Text>
                </TouchableOpacity>
            </View>
            </View>

            {/* Результаты */}
            <View style={styles.resultsHeader}>
                <Text style={styles.resultsText}>
                    Найдено {filteredBooks.length} результатов
                </Text>
            </View>

            {/* Сетка книг */}
            <ScrollView 
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.booksGrid}>
                    {filteredBooks.map(book => (
                        <BookCard
                            key={book.id}
                            id={book.id}
                            title={book.title}
                            author={book.author}
                            imageUri={book.imageUri}
                            rating={book.rating}
                            available={book.available}
                            onPress={handleBookPress}
                        />
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#636363',
    },
    header: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#4A4A4A',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#AAC0A7',
        padding: 5
    },
    searchContainer: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: "#4A4A4A"
    },
    searchInput: {
        backgroundColor: '#636363',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        fontSize: 16,
        color: '#888888',
        borderWidth: 1,
        borderColor: '#5E5E5E',
    },
    filterContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingVertical: 8,
        gap: 12,
    },
    filterButton: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#F5F5F5',
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    filterButtonActive: {
        backgroundColor: '#4A6572',
        borderColor: '#4A6572',
    },
    filterText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#666',
    },
    filterTextActive: {
        color: '#FFFFFF',
    },
    divider: {
        height: 1,
        backgroundColor: '#E0E0E0',
        marginHorizontal: 20,
        marginVertical: 8,
    },
    resultsHeader: {
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    resultsText: {
        fontSize: 16,
        color: '#666',
        fontWeight: '500',
    },
    scrollView: {
        flex: 1,
    },
    booksGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingBottom: 80, // Место для нижней навигации
    },
    bookCard: {
        width: '48%',
        marginBottom: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    bookImage: {
        width: '100%',
        height: 180,
        backgroundColor: '#4A6572',
        borderRadius: 8,
        justifyContent: 'flex-end',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    availabilityBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        margin: 8,
    },
    availabilityText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '600',
    },
    bookInfo: {
        paddingHorizontal: 4,
    },
    bookTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
        lineHeight: 18,
    },
    bookAuthor: {
        fontSize: 12,
        color: '#666',
        marginBottom: 6,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rating: {
        fontSize: 12,
        color: '#FFA000',
        fontWeight: '500',
    },
    bottomNav: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
        backgroundColor: '#FFFFFF',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    navItem: {
        alignItems: 'center',
    },
    navText: {
        fontSize: 12,
        color: '#999',
        marginTop: 4,
    },
    navTextActive: {
        fontSize: 12,
        color: '#4A6572',
        fontWeight: '600',
        marginTop: 4,
    },
});

export default CatalogScreen;