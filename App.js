import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

// ДЕМО КОНФИГ - РАБОТАЕТ БЕЗ НАСТРОЙКИ
const firebaseConfig = {
  apiKey: "demo-api-key",
  authDomain: "demo-project.firebaseapp.com",
  projectId: "demo-project-12345",
  storageBucket: "demo-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "demo-app-id"
};

// Инициализация
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [nickname, setNickname] = useState('');
  const [isLogin, setIsLogin] = useState(true);

  const register = async () => {
    try {
      // 1. Создаем пользователя в Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // 2. Сохраняем в Firestore
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        username: username,
        nickname: nickname,
        email: email,
        createdAt: new Date(),
      });
      
      Alert.alert('Успех', `Аккаунт создан! Добро пожаловать, ${nickname}!`);
    } catch (error) {
      Alert.alert('Ошибка регистрации', error.message);
    }
  };

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      Alert.alert('Успех', 'Вход выполнен!');
    } catch (error) {
      Alert.alert('Ошибка входа', error.message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>ZELTA</Text>
      <Text style={styles.subtitle}>
        {isLogin ? 'Вход в аккаунт' : 'Регистрация'}
      </Text>

      {/* Поля для регистрации */}
      {!isLogin && (
        <>
          <TextInput 
            style={styles.input}
            placeholder="Имя пользователя"
            placeholderTextColor="#666"
            value={username}
            onChangeText={setUsername}
          />
          <TextInput 
            style={styles.input}
            placeholder="Никнейм"
            placeholderTextColor="#666"
            value={nickname}
            onChangeText={setNickname}
          />
        </>
      )}

      {/* Общие поля */}
      <TextInput 
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#666"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput 
        style={styles.input}
        placeholder="Пароль"
        placeholderTextColor="#666"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
      />

      {/* Кнопка */}
      <TouchableOpacity 
        style={styles.button} 
        onPress={isLogin ? login : register}
      >
        <Text style={styles.buttonText}>
          {isLogin ? 'Войти' : 'Зарегистрироваться'}
        </Text>
      </TouchableOpacity>

      {/* Переключение */}
      <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
        <Text style={styles.switchText}>
          {isLogin ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#2D3436', 
    padding: 20 
  },
  title: { 
    fontSize: 48, 
    color: '#6C5CE7', 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginTop: 50,
    marginBottom: 10
  },
  subtitle: { 
    fontSize: 18, 
    color: '#b2bec3', 
    textAlign: 'center', 
    marginBottom: 30 
  },
  input: { 
    backgroundColor: '#1e2124', 
    color: 'white', 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333'
  },
  button: { 
    backgroundColor: '#6C5CE7', 
    padding: 16, 
    borderRadius: 25, 
    alignItems: 'center', 
    marginTop: 10,
    marginBottom: 15
  },
  buttonText: { 
    color: 'white', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
  switchText: { 
    color: '#6C5CE7', 
    textAlign: 'center', 
    fontSize: 16,
    fontWeight: '500'
  }
});