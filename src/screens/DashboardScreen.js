import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

const transactions = [
  { id: 1, name: 'Netflix', type: 'debit', amount: -15.99, date: 'Today', icon: '🎬' },
  { id: 2, name: 'Salary Credit', type: 'credit', amount: +3500, date: 'Yesterday', icon: '💼' },
  { id: 3, name: 'Supermarket', type: 'debit', amount: -84.20, date: 'May 1', icon: '🛒' },
  { id: 4, name: 'Freelance', type: 'credit', amount: +650, date: 'Apr 30', icon: '💻' },
];

const quickActions = [
  { label: 'Transfer', icon: '↗️' },
  { label: 'Pay Bills', icon: '📄' },
  { label: 'Top Up', icon: '💳' },
  { label: 'History', icon: '📊' },
];

export default function DashboardScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Balance Card */}
      <LinearGradient colors={['#0F2044', '#1A3C6E']} style={styles.balanceCard}>
        <Text style={styles.greeting}>Good morning, Alex 👋</Text>
        <Text style={styles.accountLabel}>Total Balance</Text>
        <Text style={styles.balance}>$12,847.50</Text>
        <View style={styles.cardRow}>
          <Text style={styles.cardNumber}>•••• •••• •••• 4291</Text>
          <Text style={styles.cardType}>VISA</Text>
        </View>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsRow}>
          {quickActions.map(action => (
            <TouchableOpacity key={action.label} style={styles.actionBtn}>
              <Text style={styles.actionIcon}>{action.icon}</Text>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Transactions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        {transactions.map(tx => (
          <View key={tx.id} style={styles.txRow}>
            <View style={styles.txIcon}>
              <Text style={{ fontSize: 20 }}>{tx.icon}</Text>
            </View>
            <View style={styles.txInfo}>
              <Text style={styles.txName}>{tx.name}</Text>
              <Text style={styles.txDate}>{tx.date}</Text>
            </View>
            <Text style={[
              styles.txAmount,
              { color: tx.type === 'credit' ? colors.success : colors.error }
            ]}>
              {tx.type === 'credit' ? '+' : ''}{tx.amount.toFixed(2)}
            </Text>
          </View>
        ))}
      </View>

      {/* Logout */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => navigation.replace('Login')}
      >
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  balanceCard: {
    margin: 20,
    borderRadius: 24,
    padding: 28,
    paddingTop: 56,
  },
  greeting: { color: 'rgba(255,255,255,0.7)', fontSize: 14, marginBottom: 16 },
  accountLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 13, letterSpacing: 1 },
  balance: { color: '#fff', fontSize: 38, fontWeight: '800', marginVertical: 6 },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 24 },
  cardNumber: { color: 'rgba(255,255,255,0.6)', fontSize: 14, letterSpacing: 2 },
  cardType: { color: '#C9A84C', fontWeight: '800', fontSize: 16 },
  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 16,
  },
  actionsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  actionBtn: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    width: '23%',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  actionIcon: { fontSize: 22, marginBottom: 6 },
  actionLabel: { fontSize: 11, fontWeight: '600', color: colors.textSecondary },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  txIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  txInfo: { flex: 1 },
  txName: { fontWeight: '600', color: colors.text, fontSize: 14 },
  txDate: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
  txAmount: { fontWeight: '700', fontSize: 15 },
  logoutBtn: {
    margin: 20,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.error,
    alignItems: 'center',
    marginBottom: 40,
  },
  logoutText: { color: colors.error, fontWeight: '700', fontSize: 15 },
});