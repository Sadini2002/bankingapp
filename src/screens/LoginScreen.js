import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView, Alert, Image
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Haptics from 'expo-haptics';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme/colors';

export default function LoginScreen({ navigation }) {
  const [accountNumber, setAccountNumber] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!accountNumber || !password) {
      Alert.alert('Missing Fields', 'Please enter your account number and password.');
      return;
    }

    setLoading(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    navigation.navigate('OTP', { accountNumber });
  };

  const handleBiometric = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();

    if (!hasHardware || !isEnrolled) {
      Alert.alert('Biometrics Unavailable', 'Please set up biometrics on your device.');
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Verify your identity',
      fallbackLabel: 'Use Password',
    });

    if (result.success) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      navigation.navigate('Dashboard');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.flex}
    >
      <ScrollView contentContainerStyle={styles.scroll} bounces={false}>
        {/* Header Banner */}
        <LinearGradient colors={['#0F2044', '#1A3C6E']} style={styles.header}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>⬡</Text>
          </View>
          <Text style={styles.bankName}>NOVA BANK</Text>
          <Text style={styles.tagline}>Secure. Smart. Simple.</Text>
        </LinearGradient>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to your account</Text>

          <InputField
            label="Account Number"
            value={accountNumber}
            onChangeText={setAccountNumber}
            placeholder="Enter your account number"
            keyboardType="numeric"
          />

          <InputField
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secureTextEntry
          />

          <TouchableOpacity style={styles.forgotBtn}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <PrimaryButton
            title="Sign In"
            onPress={handleLogin}
            loading={loading}
          />

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.line} />
            <Text style={styles.orText}>or continue with</Text>
            <View style={styles.line} />
          </View>

          {/* Biometric Button */}
          <TouchableOpacity style={styles.biometricBtn} onPress={handleBiometric}>
            <Text style={styles.biometricIcon}>🔒</Text>
            <Text style={styles.biometricText}>Face ID / Fingerprint</Text>
          </TouchableOpacity>

          <Text style={styles.signupText}>
            New to Nova Bank?{' '}
            <Text style={styles.signupLink}>Open an Account</Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  scroll: { flexGrow: 1 },
  header: {
    paddingTop: 70,
    paddingBottom: 50,
    alignItems: 'center',
  },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(201,168,76,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: '#C9A84C',
  },
  logoText: { fontSize: 32, color: '#C9A84C' },
  bankName: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 4,
  },
  tagline: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 12,
    marginTop: 4,
    letterSpacing: 1.5,
  },
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -24,
    padding: 28,
    paddingTop: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 28,
  },
  forgotBtn: { alignSelf: 'flex-end', marginTop: -8, marginBottom: 20 },
  forgotText: { fontSize: 13, color: colors.primary, fontWeight: '600' },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  line: { flex: 1, height: 1, backgroundColor: colors.inputBorder },
  orText: {
    marginHorizontal: 12,
    color: colors.textSecondary,
    fontSize: 12,
    letterSpacing: 0.5,
  },
  biometricBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.inputBorder,
    borderRadius: 14,
    padding: 16,
    gap: 10,
  },
  biometricIcon: { fontSize: 22 },
  biometricText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  signupText: {
    textAlign: 'center',
    marginTop: 28,
    color: colors.textSecondary,
    fontSize: 13,
  },
  signupLink: { color: colors.primary, fontWeight: '700' },
});