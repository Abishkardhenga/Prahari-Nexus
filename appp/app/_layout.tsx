import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1e40af',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Nepal Cyber Bureau',
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="complaint/step1"
          options={{
            title: 'Complainant Information',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="complaint/step2"
          options={{
            title: 'Incident Details',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="complaint/step3"
          options={{
            title: 'Suspect Information',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="complaint/step4"
          options={{
            title: 'Financial Loss',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="complaint/step5"
          options={{
            title: 'Evidence Upload',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="complaint/review"
          options={{
            title: 'Review & Submit',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="complaint/success"
          options={{
            title: 'Complaint Submitted',
            headerLeft: () => null,
            gestureEnabled: false,
          }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}
