import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Alert
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomePage() {
  const handleEmergencyCall = () => {
    Alert.alert(
      '🚨 Emergency Contact',
      'Call Cyber Bureau 24/7 Hotline?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Call Now',
          onPress: () => Linking.openURL('tel:9851286770')
        }
      ]
    );
  };

  const handleSMSReport = () => {
    Linking.openURL('sms:1111');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* Emergency Banner */}
        <TouchableOpacity
          style={styles.emergencyBanner}
          onPress={handleEmergencyCall}
        >
          <Text style={styles.emergencyIcon}>🚨</Text>
          <View style={styles.emergencyContent}>
            <Text style={styles.emergencyTitle}>EMERGENCY?</Text>
            <Text style={styles.emergencyText}>Call Cyber Bureau 24/7: 9851286770</Text>
          </View>
        </TouchableOpacity>

        {/* Hero Section */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Welcome to</Text>
          <Text style={styles.heroMainTitle}>Nepal Cyber Bureau</Text>
          <Text style={styles.heroSubtitle}>नेपाल प्रहरी साइबर ब्यूरो</Text>
          <Text style={styles.heroDescription}>
            Report cybercrime safely and securely. Your complaint will be directly submitted to the Nepal Police Cyber Bureau.
          </Text>
        </View>

        {/* Main CTA */}
        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => router.push('/complaint/step1')}
        >
          <Text style={styles.mainButtonIcon}>📝</Text>
          <View style={styles.mainButtonContent}>
            <Text style={styles.mainButtonTitle}>File a Complaint</Text>
            <Text style={styles.mainButtonSubtitle}>रिपोर्ट दर्ता गर्नुहोस्</Text>
          </View>
          <Text style={styles.mainButtonArrow}>→</Text>
        </TouchableOpacity>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>What is Cyber Bureau?</Text>
          <Text style={styles.infoText}>
            Nepal Police Cyber Bureau investigates cybercrimes including online fraud, hacking,
            cyberbullying, sextortion, identity theft, and other digital offenses under the
            Electronic Transactions Act, 2063.
          </Text>
        </View>

        {/* Crime Types */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>We Handle These Crimes</Text>
          <View style={styles.crimeGrid}>
            {[
              { icon: '💳', label: 'Online Fraud' },
              { icon: '🔒', label: 'Hacking' },
              { icon: '📱', label: 'Cyberbullying' },
              { icon: '🎭', label: 'Identity Theft' },
              { icon: '💰', label: 'Financial Scam' },
              { icon: '📧', label: 'Phishing' },
            ].map((crime, index) => (
              <View key={index} style={styles.crimeItem}>
                <Text style={styles.crimeIcon}>{crime.icon}</Text>
                <Text style={styles.crimeLabel}>{crime.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleSMSReport}
          >
            <Text style={styles.actionIcon}>💬</Text>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Report via SMS</Text>
              <Text style={styles.actionSubtitle}>Send to 1111</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => Linking.openURL('mailto:cyberbureau@nepalpolice.gov.np')}
          >
            <Text style={styles.actionIcon}>✉️</Text>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Email Bureau</Text>
              <Text style={styles.actionSubtitle}>cyberbureau@nepalpolice.gov.np</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Contact Info */}
        <View style={styles.contactCard}>
          <Text style={styles.contactTitle}>Nepal Police Cyber Bureau</Text>
          <Text style={styles.contactText}>📍 Bhotahity, Kathmandu, Nepal</Text>
          <Text style={styles.contactText}>📞 +977-01-5319044</Text>
          <Text style={styles.contactText}>📱 9851286770 (24/7)</Text>
          <Text style={styles.contactText}>📠 1100 (Fax)</Text>
        </View>

        {/* Important Notice */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeTitle}>⚠️ Important Notice</Text>
          <Text style={styles.noticeText}>
            After submitting your complaint digitally, you must visit the Cyber Bureau office
            at Bhotahity, Kathmandu within 7 days with original documents and evidence for
            verification.
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            For immediate threats or active attacks, please call directly instead of filling the form.
          </Text>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  emergencyBanner: {
    backgroundColor: '#dc2626',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  emergencyIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  emergencyContent: {
    flex: 1,
  },
  emergencyTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  emergencyText: {
    color: '#fff',
    fontSize: 14,
  },
  hero: {
    backgroundColor: '#1e40af',
    borderRadius: 12,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
  },
  heroTitle: {
    color: '#93c5fd',
    fontSize: 14,
    marginBottom: 4,
  },
  heroMainTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  heroSubtitle: {
    color: '#93c5fd',
    fontSize: 16,
    marginBottom: 12,
  },
  heroDescription: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  mainButton: {
    backgroundColor: '#16a34a',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  mainButtonIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  mainButtonContent: {
    flex: 1,
  },
  mainButtonTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  mainButtonSubtitle: {
    color: '#dcfce7',
    fontSize: 14,
  },
  mainButtonArrow: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#1e40af',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1e40af',
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#666',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  crimeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  crimeItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: '30%',
    minWidth: 100,
  },
  crimeIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  crimeLabel: {
    fontSize: 12,
    textAlign: 'center',
    color: '#666',
  },
  actionButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  actionIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  actionSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  contactCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1e40af',
  },
  contactText: {
    fontSize: 14,
    marginBottom: 6,
    color: '#666',
  },
  noticeCard: {
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#fbbf24',
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#92400e',
  },
  noticeText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#92400e',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginBottom: 8,
  },
  version: {
    fontSize: 10,
    color: '#ccc',
  },
});
