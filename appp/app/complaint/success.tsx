import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SuccessScreen() {
  const referenceNumber = `NCB${Date.now()}`;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.successIcon}>
          <Text style={styles.checkmark}>✓</Text>
        </View>

        <Text style={styles.title}>Complaint Submitted!</Text>
        <Text style={styles.subtitle}>उजुरी सफलतापूर्वक पेश भयो</Text>

        <View style={styles.referenceCard}>
          <Text style={styles.referenceLabel}>Reference Number</Text>
          <Text style={styles.referenceNumber}>{referenceNumber}</Text>
          <Text style={styles.referenceSubtext}>
            Keep this number safe for future reference
          </Text>
        </View>

        <View style={styles.warningCard}>
          <Text style={styles.warningIcon}>⚠️</Text>
          <Text style={styles.warningTitle}>Important Notice</Text>
          <Text style={styles.warningText}>
            Your complaint has been digitally submitted. However, you must visit the Cyber Bureau office at Bhotahity, Kathmandu within 7 days with:
          </Text>
          <Text style={styles.warningList}>• Original ID documents</Text>
          <Text style={styles.warningList}>• Printed copy of this complaint</Text>
          <Text style={styles.warningList}>• All evidence materials</Text>
          <Text style={styles.warningList}>• Transaction receipts (if applicable)</Text>
        </View>

        <View style={styles.contactCard}>
          <Text style={styles.contactTitle}>Contact Information</Text>
          <Text style={styles.contactText}>📍 Bhotahity, Kathmandu</Text>
          <Text style={styles.contactText}>📞 +977-01-5319044</Text>
          <Text style={styles.contactText}>📱 9851286770 (24/7)</Text>
        </View>

        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.homeButtonText}>Return to Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.newComplaintButton}
          onPress={() => router.replace('/complaint/step1')}
        >
          <Text style={styles.newComplaintButtonText}>File Another Complaint</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#16a34a',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 32,
    marginBottom: 24,
  },
  checkmark: {
    fontSize: 48,
    color: '#fff',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  referenceCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1e40af',
  },
  referenceLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  referenceNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 8,
    letterSpacing: 1,
  },
  referenceSubtext: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  warningCard: {
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#fbbf24',
  },
  warningIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#92400e',
    marginBottom: 8,
  },
  warningText: {
    fontSize: 14,
    color: '#92400e',
    lineHeight: 20,
    marginBottom: 8,
  },
  warningList: {
    fontSize: 14,
    color: '#92400e',
    lineHeight: 20,
    marginLeft: 8,
  },
  contactCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 8,
  },
  contactText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  homeButton: {
    backgroundColor: '#1e40af',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  homeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  newComplaintButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  newComplaintButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
});
