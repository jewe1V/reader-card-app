// app/(admin)/scan.tsx
import { BarcodeScanningResult, CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { ArrowLeft, CheckCircle, IdCard, Mail, XCircle } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type ScanState = 'idle' | 'loading' | 'success' | 'error';

export default function ScanQRScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanState, setScanState] = useState<ScanState>('idle');
  const [scannedData, setScannedData] = useState<any>(null);
  const cameraRef = useRef<CameraView>(null);

  // Запрос доступа к камере
  useEffect(() => {
    if (!permission) return;

    if (!permission.granted) {
      requestPermission();
    }
  }, [permission]);

  const handleBarCodeScanned = ({ type, data }: BarcodeScanningResult) => {
    if (scanState !== 'idle') return;

    setScanState('loading');
    cameraRef.current?.pausePreview(); // Остановить камеру после сканирования

    // Имитация запроса к серверу по ID из QR-кода
    setTimeout(() => {
      // Пример: QR содержит ID "LIB14-2024-5892"
      if (data.includes('LIB14')) {
        setScannedData({
          id: data,
          name: 'Иванов Иван Иванович',
          email: 'ivanov_ivan@mail.ru',
          issuedBooks: [
            {
              title: 'Project Hail Mary',
              author: 'Andy Weir',
              cover: 'https://i.imgur.com/9j3K8xL.jpeg',
              dueDate: '05.12.2025',
            },
            {
              title: 'Educated',
              author: 'Tara Westover',
              cover: 'https://i.imgur.com/6z3v9xP.jpeg',
              dueDate: '30.11.2025',
            },
          ],
        });
        setScanState('success');
      } else {
        setScanState('error');
        Alert.alert('Ошибка', 'QR-код не распознан или недействителен');
        setTimeout(() => {
          setScanState('idle');
          cameraRef.current?.resumePreview();
        }, 2000);
      }
    }, 1500);
  };

  const resetScan = () => {
    setScanState('idle');
    setScannedData(null);
    cameraRef.current?.resumePreview();
  };

  if (!permission) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Загрузка...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <TouchableOpacity onPress={requestPermission} style={styles.permissionButton}>
          <Text style={styles.permissionText}>Предоставить доступ к камере</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Сканирование</Text>
        <View style={{ width: 28 }} />
      </View>

      {/* Сканер или результат */}
      {scanState === 'idle' && (
        <>
          <View style={styles.scannerContainer}>
            <CameraView
              ref={cameraRef}
              style={StyleSheet.absoluteFillObject}
              facing="back"
              barcodeScannerSettings={{
                barcodeTypes: ['qr'],
              }}
              onBarcodeScanned={handleBarCodeScanned}
            />
            <View style={styles.overlay}>
              <View style={styles.scanFrame} />
              <Text style={styles.scanText}>Сканирование QR-кода...</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.scanButton} onPress={() => {}}>
            <Text style={styles.scanButtonText}>Начать сканирование</Text>
          </TouchableOpacity>
        </>
      )}

      {scanState === 'loading' && (
        <View style={styles.resultContainer}>
          <ActivityIndicator size="large" color="#c8e6c9" />
          <Text style={styles.loadingText}>Загрузка...</Text>
        </View>
      )}

      {scanState === 'success' && scannedData && (
        <View style={styles.resultContainer}>
          {/* Профиль читателя */}
          <View style={styles.userCard}>
            <Text style={styles.userName}>{scannedData.name}</Text>
            <View style={styles.userRow}>
              <IdCard size={18} color="#aaa" />
              <Text style={styles.userId}>ID: {scannedData.id}</Text>
            </View>
            <View style={styles.userRow}>
              <Mail size={18} color="#aaa" />
              <Text style={styles.userEmail}>{scannedData.email}</Text>
            </View>
            <View style={styles.issuedBadge}>
              <Text style={styles.issuedText}>Выдано {scannedData.issuedBooks.length}</Text>
            </View>
          </View>

          {/* Книги на руках */}
          <Text style={styles.sectionTitle}>На руках</Text>
          {scannedData.issuedBooks.map((book: any, i: number) => (
            <View key={i} style={styles.bookItem}>
              <Image source={{ uri: book.cover }} style={styles.bookCover} />
              <View style={styles.bookInfo}>
                <Text style={styles.bookTitle}>{book.title}</Text>
                <Text style={styles.bookDue}>До: {book.dueDate}</Text>
              </View>
            </View>
          ))}

          {/* Кнопки действия */}
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.confirmButton}>
              <CheckCircle size={20} color="#1b5e20" />
              <Text style={styles.confirmText}>Оформить</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelButton} onPress={resetScan}>
              <XCircle size={20} color="#999" />
              <Text style={styles.cancelText}>Отменить</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={resetScan} style={styles.retryText}>
            <Text style={{ color: '#888', textAlign: 'center', marginTop: 20 }}>
              Другое сканирование
            </Text>
          </TouchableOpacity>
        </View>
      )}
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

  scannerContainer: {
    flex: 1,
    margin: 32,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#333',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  scanFrame: {
    width: 250,
    height: 250,
    borderWidth: 3,
    borderColor: '#c8e6c9',
    borderRadius: 20,
    backgroundColor: 'transparent',
  },
  scanText: {
    marginTop: 32,
    fontSize: 16,
    color: '#fff',
  },

  scanButton: {
    margin: 32,
    backgroundColor: '#c8e6c9',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  scanButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1b5e20',
  },

  permissionButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  permissionText: {
    fontSize: 18,
    color: '#fff',
  },

  resultContainer: {
    flex: 1,
    padding: 20,
  },
  loadingText: {
    marginTop: 20,
    fontSize: 18,
    color: '#aaa',
    textAlign: 'center',
  },

  userCard: {
    backgroundColor: '#2d2d2d',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  userName: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 12 },
  userRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  userId: { color: '#ccc', marginLeft: 10 },
  userEmail: { color: '#ccc', marginLeft: 10 },
  issuedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 8,
  },
  issuedText: { color: '#fff', fontSize: 14 },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  bookItem: {
    flexDirection: 'row',
    backgroundColor: '#2d2d2d',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  bookCover: {
    width: 60,
    height: 85,
    borderRadius: 10,
    marginRight: 16,
  },
  bookInfo: { flex: 1, justifyContent: 'center' },
  bookTitle: { fontSize: 16, color: '#fff', fontWeight: '600' },
  bookDue: { fontSize: 14, color: '#aaa', marginTop: 4 },

  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 12,
  },
  confirmButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#c8e6c9',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: { marginLeft: 8, fontSize: 18, fontWeight: '600', color: '#1b5e20' },
  cancelButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#3a3a3a',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: { marginLeft: 8, fontSize: 18, color: '#ccc' },

  retryText: { marginTop: 20 },
});