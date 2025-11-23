// components/AuthScreen.tsx (ваш существующий код с изменениями)
import Checkbox from 'expo-checkbox';
import React, { FC, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from 'react-native';
import { useAuth } from '../context/AuthContext';

interface AuthScreenProps {
  // onLogin больше не нужен, так как используем контекст
}

const logo = require('../assets/images/logo.jpg');

export const AuthScreen: FC<AuthScreenProps> = () => {
  const { login, isLoading, error } = useAuth();
  
  const [loginValue, setLoginValue] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [visible, setVisible] = useState<boolean>(false);
  const [remember, setRemember] = useState<boolean>(false);

  // Очистка ошибки при изменении полей
  useEffect(() => {
    if (error) {
      // Очищаем ошибку при изменении полей ввода
      // Это можно вынести в контекст если нужно
    }
  }, [loginValue, password]);

  const handleLogin = () => {
    Keyboard.dismiss();
    if (loginValue.trim() && password.trim()) {
      login({ 
        login: loginValue.trim(), 
        password: password.trim(), 
        remember 
      });
    }
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard} accessible={false}>
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.container}
        >
          <Image source={logo} style={styles.logo} resizeMode="cover" />

          <Text style={styles.title}>Городская библиотека #14</Text>
          <Text style={styles.subtitle}>Читательский билет</Text>

          <View style={styles.card}>
            {/* Показ ошибки */}
            {error && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            <Text style={styles.label}>Логин</Text>
            <TextInput
              value={loginValue}
              onChangeText={setLoginValue}
              placeholder="Номер телефона или Эл. почта"
              placeholderTextColor="#6b6b6b"
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              editable={!isLoading}
            />

            <Text style={[styles.label, { marginTop: 18 }]}>Пароль</Text>
            <View style={styles.passwordRow}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Введите пароль"
                placeholderTextColor="#6b6b6b"
                style={[styles.input, { flex: 1 }]}
                secureTextEntry={!visible}
                autoCapitalize="none"
                editable={!isLoading}
              />
              <TouchableOpacity
                onPress={() => setVisible(!visible)}
                style={styles.eyeBtn}
                disabled={isLoading}
              >
                <Text style={styles.eyeText}>{visible ? '🙈' : '👁️'}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.rowBetween}>
              <View style={styles.rememberRow}>
                <Checkbox 
                  value={remember} 
                  onValueChange={setRemember} 
                  color={remember ? '#c7dccb' : undefined}
                  disabled={isLoading}
                />
                <Text style={styles.rememberText}>Запомнить меня</Text>
              </View>

              <TouchableOpacity disabled={isLoading}>
                <Text style={[styles.forgot, isLoading && styles.disabledText]}>
                  Забыли пароль?
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
              onPress={handleLogin}
              activeOpacity={0.8}
              disabled={isLoading || !loginValue.trim() || !password.trim()}
            >
              {isLoading ? (
                <ActivityIndicator color="#000" size="small" />
              ) : (
                <Text style={styles.loginButtonText}>Войти</Text>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.termsWrap}>
            <Text style={styles.termsSmall}>
              Используя приложение, вы соглашаетесь с
            </Text>
            <TouchableOpacity disabled={isLoading}>
              <Text style={[styles.termsBig, isLoading && styles.disabledText]}>
                Условиями использования
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default AuthScreen;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#636363' },
  container: { 
    flex: 1, 
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 20,
  },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 16,
    marginTop: 12,
    backgroundColor: '#c7dccb',
    marginBottom: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#AAC0A7',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#888888',
    marginBottom: 18,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: '#2b2b2b',
    padding: 18,
    borderRadius: 14,
    elevation: 6,
  },
  label: { 
    color: '#c7dccb', 
    marginBottom: 8, 
    fontSize: 14,
    fontWeight: '400',
  },
  input: {
    backgroundColor: '#404040',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#555555',
  },
  passwordRow: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  eyeBtn: {
    padding: 10,
    marginLeft: 8,
  },
  eyeText: {
    fontSize: 18,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 8,
  },
  rememberRow: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  rememberText: { 
    color: '#bfbfbf', 
    marginLeft: 8,
    fontSize: 14,
  },
  forgot: { 
    color: '#c7dccb',
    fontSize: 14,
  },
  loginButton: {
    marginTop: 24,
    marginBottom: 6,
    backgroundColor: '#c7dccb',
    paddingVertical: 18,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  loginButtonDisabled: {
    backgroundColor: '#8a9a8a',
    opacity: 0.6,
  },
  loginButtonText: { 
    fontSize: 16, 
    color: '#000',
    fontWeight: '400',
  },
  termsWrap: { 
    marginTop: 28, 
    alignItems: 'center' 
  },
  termsSmall: { 
    color: '#9b9b9b', 
    marginBottom: 4,
    fontSize: 12,
    textAlign: 'center',
  },
  termsBig: { 
    marginTop: 8,
    color: '#AAC0A7', 
    fontSize: 16,
    fontWeight: '400',
  },
  disabledText: {
    opacity: 0.5,
  },
  errorContainer: {
    backgroundColor: '#5a2e2e',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#7a3e3e',
  },
  errorText: {
    color: '#ff6b6b',
    fontSize: 14,
    textAlign: 'center',
  },
});