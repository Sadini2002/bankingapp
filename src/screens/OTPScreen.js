import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TextInput, StyleSheet, TouchableOpacity, Alert
} from 'react-native';
import * as Haptics from 'expo-haptics';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme/colors';

export default function OTPScreen({ navigation, route }) {
  const { accountNumber } = route.params;
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [loading, setLoading] = useState(false);
  const inputs = useRef([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(t => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    if (text && index < 5) inputs.current[index + 1].focus();
  };

  const handleKeyPress = ({ nativeEvent }, index) => {
    if (nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length < 6) {
      Alert.alert('Incomplete OTP', 'Please enter all 6 digits.');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    // Demo: any 6 digits works
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    navigation.navigate('Dashboard');
  };

  const maskedNumber = `****${accountNumber.slice(-4)}`;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Verification</Text>
      <Text style={styles.subtitle}>
        Enter the 6-digit OTP sent to your registered mobile for account {maskedNumber}
      </Text>

      {/* OTP Boxes */}
      <View style={styles.otpRow}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={r => inputs.current[index] = r}
            style={[styles.otpBox, digit && styles.otpBoxFilled]}
            maxLength={1}
            keyboardType="numeric"
            value={digit}
            onChangeText={text => handleChange(text, index)}
            onKeyPress={e => handleKeyPress(e, index)}
            selectTextOnFocus
          />
        ))}
      </View>

      {/* Resend */}
      <View style={styles.resendRow}>
        {timer > 0 ? (
          <Text style={styles.timerText}>Resend OTP in 0:{String(timer).padStart(2,'0')}</Text>
        ) : (
          <TouchableOpacity onPress={() => setTimer(30)}>
            <Text style={styles.resendText}>Resend OTP</Text>
          </TouchableOpacity>
        )}
      </View>

      <PrimaryButton title="Verify OTP" onPress={handleVerify} loading={loading} />

      <Text style={styles.note}>
        🔒 For your security, do not share this OTP with anyone.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: 28,
    paddingTop: 70,
  },
  back: { marginBottom: 32 },
  backText: { fontSize: 16, color: colors.primary, fontWeight: '600' },
  title: { fontSize: 28, fontWeight: '800', color: colors.text, marginBottom: 8 },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: 36,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  otpBox: {
    width: 50,
    height: 56,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.inputBorder,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    backgroundColor: colors.background,
  },
  otpBoxFilled: {
    borderColor: colors.primary,
    backgroundColor: '#EEF2FF',
  },
  resendRow: { alignItems: 'center', marginBottom: 28 },
  timerText: { color: colors.textSecondary, fontSize: 14 },
  resendText: { color: colors.primary, fontWeight: '700', fontSize: 14 },
  note: {
    marginTop: 28,
    color: colors.textSecondary,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
});