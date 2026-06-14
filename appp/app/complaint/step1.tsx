import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FormInput } from '../../components/FormInput';
import { FormPicker } from '../../components/FormPicker';
import { provinces, districts, idTypes, genders } from '../../constants/nepalData';
import { ComplainantInfo } from '../../types';

export default function Step1() {
  const [formData, setFormData] = useState<ComplainantInfo>({
    fullName: '',
    dateOfBirth: '',
    gender: 'Male',
    idType: 'Citizenship',
    idNumber: '',
    province: '',
    district: '',
    municipality: '',
    wardNumber: '',
    temporaryAddress: '',
    phoneNumber: '',
    email: '',
    occupation: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ComplainantInfo, string>>>({});
  const [availableDistricts, setAvailableDistricts] = useState<string[]>([]);

  const handleProvinceChange = (province: string) => {
    setFormData({ ...formData, province, district: '' });
    setAvailableDistricts(districts[province] || []);
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof ComplainantInfo, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    } else {
      const dob = new Date(formData.dateOfBirth);
      const today = new Date();
      const age = today.getFullYear() - dob.getFullYear();
      if (age < 18) {
        newErrors.dateOfBirth = 'You must be 18 years or older';
      }
    }

    if (!formData.idNumber.trim()) {
      newErrors.idNumber = 'ID number is required';
    }

    if (!formData.province) {
      newErrors.province = 'Province is required';
    }

    if (!formData.district) {
      newErrors.district = 'District is required';
    }

    if (!formData.municipality.trim()) {
      newErrors.municipality = 'Municipality/VDC is required';
    }

    if (!formData.wardNumber.trim()) {
      newErrors.wardNumber = 'Ward number is required';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^98\d{8}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Phone must be in format 98XXXXXXXX';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      // Store in global state or context (for now, just navigate)
      // TODO: Implement proper state management
      router.push('/complaint/step2');
    } else {
      Alert.alert('Validation Error', 'Please fill in all required fields correctly');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* Progress Indicator */}
        <View style={styles.progress}>
          <View style={[styles.progressStep, styles.progressStepActive]}>
            <Text style={styles.progressStepTextActive}>1</Text>
          </View>
          <View style={styles.progressLine} />
          <View style={styles.progressStep}>
            <Text style={styles.progressStepText}>2</Text>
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

        <Text style={styles.title}>Complainant Information</Text>
        <Text style={styles.subtitle}>निवेदकको विवरण</Text>

        <View style={styles.form}>
          <FormInput
            label="Full Name / पूरा नाम"
            value={formData.fullName}
            onChangeText={(text) => setFormData({ ...formData, fullName: text })}
            error={errors.fullName}
            required
            placeholder="Enter your full name"
          />

          <FormInput
            label="Date of Birth / जन्म मिति (YYYY-MM-DD)"
            value={formData.dateOfBirth}
            onChangeText={(text) => setFormData({ ...formData, dateOfBirth: text })}
            error={errors.dateOfBirth}
            required
            placeholder="1995-01-15"
            keyboardType="numbers-and-punctuation"
          />

          <FormPicker
            label="Gender / लिङ्ग"
            value={formData.gender}
            items={genders}
            onValueChange={(value) => setFormData({ ...formData, gender: value as any })}
            required
          />

          <FormPicker
            label="ID Type / परिचय पत्रको प्रकार"
            value={formData.idType}
            items={idTypes}
            onValueChange={(value) => setFormData({ ...formData, idType: value as any })}
            required
          />

          <FormInput
            label="ID Number / परिचय पत्र नम्बर"
            value={formData.idNumber}
            onChangeText={(text) => setFormData({ ...formData, idNumber: text })}
            error={errors.idNumber}
            required
            placeholder="Enter citizenship/ID number"
          />

          <FormPicker
            label="Province / प्रदेश"
            value={formData.province}
            items={provinces}
            onValueChange={handleProvinceChange}
            error={errors.province}
            required
          />

          <FormPicker
            label="District / जिल्ला"
            value={formData.district}
            items={availableDistricts}
            onValueChange={(value) => setFormData({ ...formData, district: value })}
            error={errors.district}
            required
            placeholder={formData.province ? 'Select district' : 'Select province first'}
          />

          <FormInput
            label="Municipality/VDC / नगरपालिका/गाउँपालिका"
            value={formData.municipality}
            onChangeText={(text) => setFormData({ ...formData, municipality: text })}
            error={errors.municipality}
            required
            placeholder="Enter municipality or VDC"
          />

          <FormInput
            label="Ward Number / वडा नम्बर"
            value={formData.wardNumber}
            onChangeText={(text) => setFormData({ ...formData, wardNumber: text })}
            error={errors.wardNumber}
            required
            placeholder="Enter ward number"
            keyboardType="number-pad"
          />

          <FormInput
            label="Temporary Address (Optional) / अस्थायी ठेगाना"
            value={formData.temporaryAddress}
            onChangeText={(text) => setFormData({ ...formData, temporaryAddress: text })}
            placeholder="Enter temporary address if different"
            multiline
            numberOfLines={2}
          />

          <FormInput
            label="Phone Number / फोन नम्बर"
            value={formData.phoneNumber}
            onChangeText={(text) => setFormData({ ...formData, phoneNumber: text })}
            error={errors.phoneNumber}
            required
            placeholder="98XXXXXXXX"
            keyboardType="phone-pad"
            maxLength={10}
          />

          <FormInput
            label="Email Address / इमेल ठेगाना"
            value={formData.email}
            onChangeText={(text) => setFormData({ ...formData, email: text })}
            error={errors.email}
            required
            placeholder="your.email@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <FormInput
            label="Occupation (Optional) / पेशा"
            value={formData.occupation}
            onChangeText={(text) => setFormData({ ...formData, occupation: text })}
            placeholder="Enter your occupation"
          />
        </View>

        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Next: Incident Details →</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            All fields marked with * are required
          </Text>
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
  nextButton: {
    backgroundColor: '#16a34a',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
  },
});
