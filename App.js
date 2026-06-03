import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import Toast from 'react-native-toast-message';
import { CustomAlertProvider } from './src/components/CustomAlert/CustomAlert';

import { toastConfig } from './src/components/Toast/ToastConfig';
import { AuthProvider } from './src/contexts/AuthContext';
import Routes from './src/routes';

export default function App() {
  return (
    <NavigationContainer>
      <AuthProvider>
        <StatusBar barStyle="light-content" backgroundColor="#121212" />
        <Routes />
        
        <CustomAlertProvider />
      </AuthProvider>
      
      <Toast config={toastConfig} />
    </NavigationContainer>
  );
}