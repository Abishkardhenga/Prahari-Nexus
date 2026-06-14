import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FormInput } from '../../components/FormInput';
import { FormPicker } from '../../components/FormPicker';
import { crimeCategories, platforms } from '../../constants/nepalData';
import { IncidentDetails } from '../../types';

export default function Step2() {
  const [formData, setFormData] = useState<IncidentDetails>({
    dateOfIncident: '',
    timeOfIncident: '',
    crimeCategory: '',
    platform: '',
    platformOther: '',
    description: '',
    isOngoing: false,
    reportedElsewhere: false,
    reportedWhereDetails: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof IncidentDetails, string>>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof IncidentDetails, string>> = {};

    if (!formData.dateOfIncident) {
      newErrors.dateOfIncident = 'Date of incident is required';
    }

    if (!formData.crimeCategory) {
      newErrors.crimeCategory = 'Crime category is required';
    }

    if (!formData.platform) {
      newErrors.platform = 'Platform is required';
    }

    if (formData.platform === 'Other' && !formData.platformOther?.trim()) {
      newErrors.platformOther = 'Please specify the platform';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.trim().length < 100) {
      newErrors.description = 'Description must be at least 100 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      router.push('/complaint/step3');
    } else {
      Alert.alert('Validation Error', 'Please fill in all required fields correctly');
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* Progress Indicator */}
        <View style={styles.progress}>
          <View style={styles.progressStep}>
            <Text style={styles.progressStepText}>1</Text>
          </View>
          <View style={[styles.progressLine, styles.progressLineActive]} />
          <View style={[styles.progressStep, styles.progressStepActive]}>
            <Text style={styles.progressStepTextActive}>2</Text>
          </View>
          <View style={styles.progressLine} />
          <View style={styles.progressStep}>
            <Text style={styles.progressStepText}>3</Text>
          </View>
          <View style={styles.progressLine} />
          <View style={styles.progressStep}>
            <Text style={styles.progressStepText}>4</Text>
          </View>
          <View style={styles.progressLine} />
          <View style={styles.progressStep}>
            <Text style={styles.progressStepText}>5</Text>
          </View>
        </View>

        <Text style={styles.title}>Incident Details</Text>
        <Text style={styles.subtitle}>घटना विवरण</Text>

        <View style={styles.form}>
          <FormInput
            label="Date of Incident / घटना भएको मिति (YYYY-MM-DD)"
            value={formData.dateOfIncident}
            onChangeText={(text) => setFormData({ ...formData, dateOfIncident: text })}
            error={errors.dateOfIncident}
            required
            placeholder="2024-01-15"
            keyboardType="numbers-and-punctuation"
          />

          <FormInput
            label="Time of Incident (Optional) / घटना भएको समय"
            value={formData.timeOfIncident}
            onChangeText={(text) => setFormData({ ...formData, timeOfIncident: text })}
            placeholder="14:30 (HH:MM)"
            keyboardType="numbers-and-punctuation"
          />

          <FormPicker
            label="Crime Category / अपराधको प्रकार"
            value={formData.crimeCategory}
            items={crimeCategories}
            onValueChange={(value) => setFormData({ ...formData, crimeCategory: value })}
            error={errors.crimeCategory}
            required
          />

          <FormPicker
            label="Platform/Medium / प्लेटफर्म/माध्यम"
            value={formData.platform}
            items={platforms}
            onValueChange={(value) => setFormData({ ...formData, platform: value })}
            error={errors.platform}
            required
          />

          {formData.platform === 'Other' && (
            <FormInput
              label="Specify Platform / प्लेटफर्म उल्लेख गर्नुहोस्"
              value={formData.platformOther || ''}
              onChangeText={(text) => setFormData({ ...formData, platformOther: text })}
              error={errors.platformOther}
              required
              placeholder="Enter platform name"
            />
          )}

          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>Is the incident still ongoing? / के घटना अझै जारी छ?</Text>
            <Switch
              value={formData.isOngoing}
              onValueChange={(value) => setFormData({ ...formData, isOngoing: value })}
              trackColor={{ false: '#d1d5db', true: '#16a34a' }}
              thumbColor={formData.isOngoing ? '#fff' : '#f4f4f4'}
            />
          </View>

          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>Have you reported this elsewhere? / के यो कतै रिपोर्ट गरिसक्नु भएको छ?</Text>
            <Switch
              value={formData.reportedElsewhere}
              onValueChange={(value) => setFormData({ ...formData, reportedElsewhere: value })}
              trackColor={{ false: '#d1d5db', true: '#16a34a' }}
              thumbColor={formData.reportedElsewhere ? '#fff' : '#f4f4f4'}
            />
          </View>

          {formData.reportedElsewhere && (
            <FormInput
              label="If yes, where? / यदि हो भने, कहाँ?"
              value={formData.reportedWhereDetails || ''}
              onChangeText={(text) => setFormData({ ...formData, reportedWhereDetails: text })}
              placeholder="e.g., Local police station, online platform"
              multiline
              numberOfLines={2}
            />
          )}

          <FormInput
            label="Incident Description / घटनाको विस्तृत विवरण (Minimum 100 characters)"
            value={formData.description}
            onChangeText={(text) => setFormData({ ...formData, description: text })}
            error={errors.description}
            required
            placeholder="Describe the incident in detail - what happened, when, how, and any other relevant information..."
            multiline
            numberOfLines={8}
            maxLength={2000}
            style={{ height: 120 }}
          />
          <Text style={styles.charCount}>
            {formData.description.length} / 2000 characters
            {formData.description.length < 100 && ` (${100 - formData.description.length} more needed)`}
          </Text>

          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>💡</Text>
            <Text style={styles.infoText}>
              Include timestamps, usernames, account numbers, transaction IDs, and any other details that can help the investigation.
            </Text>
          </View>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextButtonText}>Next →</Text>
          </TouchableOpacity>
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
  progress: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  progressStep: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e5e5e5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressStepActive: {
    backgroundColor: '#1e40af',
  },
  progressStepText: {
    color: '#999',
    fontWeight: 'bold',
  },
  progressStepTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  progressLine: {
    width: 40,
    height: 2,
    backgroundColor: '#e5e5e5',
  },
  progressLineActive: {
    backgroundColor: '#1e40af',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 8,
  },
  switchLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    marginRight: 12,
  },
  charCount: {
    fontSize: 12,
    color: '#666',
    textAlign: 'right',
    marginTop: -8,
    marginBottom: 12,
  },
  infoBox: {
    backgroundColor: '#eff6ff',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#1e40af',
    lineHeight: 18,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  backButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  backButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  nextButton: {
    flex: 2,
    backgroundColor: '#16a34a',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
