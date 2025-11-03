// app/login.tsx
import { FontAwesome, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function LoginScreen() {
  const router = useRouter();
  const [nameOrPhone, setNameOrPhone] = useState('');
  const [password, setPassword] = useState('');

  const onLogin = async () => {
    if (!nameOrPhone.trim() || !password.trim()) {
      return Alert.alert('Thiếu thông tin', 'Vui lòng nhập đủ tên/số điện thoại và mật khẩu.');
    }
    router.replace('/');
  };

  const onSignUp = () => {
    router.push('/signup');
  };

  const onForgotPassword = () => {
    router.push('/forgot-password');
  };

  const onLoginWithFacebook = () => {
    Alert.alert('Demo', 'Login với Facebook (chưa implement)');
  };

  const onLoginWithGoogle = () => {
    Alert.alert('Demo', 'Login với Google (chưa implement)');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ImageBackground
        source={require('../assets/images/background.png')}
        style={styles.bg}
        imageStyle={{ resizeMode: 'cover', opacity: 0.9 }}
      >
        <SafeAreaView style={styles.safe}>
          <View style={styles.logoWrap}>
            <Image source={require('../assets/images/react-logo.png')} style={styles.logo} resizeMode="contain" />
            <Text style={styles.brand}>BAR Motorcycle</Text>
            <Text style={styles.slogan}>Sparepart E-Commerce</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.title}>LOG IN</Text>
            <Text style={styles.greeting}>Hi, Welcome !</Text>

            <View style={styles.inputRow}>
              <FontAwesome name="user" size={18} style={styles.icon} />
              <TextInput
                placeholder="Username / Phone"
                placeholderTextColor="#9aa0a6"
                style={styles.input}
                value={nameOrPhone}
                onChangeText={setNameOrPhone}
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputRow}>
              <MaterialIcons name="lock-outline" size={20} style={styles.icon} />
              <TextInput
                placeholder="Password"
                placeholderTextColor="#9aa0a6"
                secureTextEntry
                style={styles.input}
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <TouchableOpacity style={styles.forgotLink} onPress={onForgotPassword}>
              <Text style={styles.forgotLinkText}>Quên mật khẩu?</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.primaryButton} activeOpacity={0.85} onPress={onLogin}>
              <Text style={styles.primaryButtonText}>LOG IN</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.linkButton} onPress={onSignUp}>
              <Text style={styles.linkButtonText}>SIGN UP</Text>
            </TouchableOpacity>

            <View style={styles.socialRow}>
              <TouchableOpacity style={styles.socialBtnFacebook} onPress={onLoginWithFacebook}>
                <FontAwesome5 name="facebook-f" size={18} color="#fff" />
              </TouchableOpacity>

              <Text style={styles.orText}>OR</Text>

              <TouchableOpacity style={styles.socialBtnGoogle} onPress={onLoginWithGoogle}>
                <FontAwesome5 name="google" size={18} color="#DB4437" />
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  safe: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  logoWrap: {
    alignItems: 'center',
    marginBottom: 18,
  },
  logo: {
    width: 120,
    height: 80,
    marginBottom: 6,
  },
  brand: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0b3a1a',
  },
  slogan: {
    fontSize: 12,
    color: '#41644a',
    marginTop: 2,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 14,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0b2b14',
    marginBottom: 4,
    textAlign: 'center',
  },
  greeting: {
    fontSize: 12,
    color: '#5b6a5c',
    marginBottom: 12,
    textAlign: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginTop: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e6e6e6',
    paddingHorizontal: 8,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
  },
  icon: {
    color: '#7b8a7d',
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#222',
    paddingVertical: 0,
  },
  forgotLink: {
    marginTop: 8,
    alignItems: 'flex-end',
    paddingRight: 6,
  },
  forgotLinkText: {
    color: '#d9534f',
    fontWeight: '600',
  },
  primaryButton: {
    marginTop: 18,
    backgroundColor: '#2466caff',
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  linkButton: {
    marginTop: 10,
    alignItems: 'center',
    paddingVertical: 6,
  },
  linkButtonText: {
    color: '#7ec02e',
    fontWeight: '700',
  },
  socialRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialBtnFacebook: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1877F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  socialBtnGoogle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e6e6e6',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  orText: {
    color: '#777',
    fontWeight: '700',
  },
});
