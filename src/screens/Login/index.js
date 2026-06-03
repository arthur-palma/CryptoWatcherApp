import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useContext, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import Toast from 'react-native-toast-message';

import { AuthContext } from '../../contexts/AuthContext';
import {
  COLORS,
  button, buttonText, container,
  forgotPasswordBtn, forgotPasswordText, headerContainer,
  inputContainer, inputField, inputIcon,
  logoIcon,
  passwordToggleBtn,
  registerButton, registerTextCommon, registerTextLink,
  scrollContent,
  subtitle, title
} from './style';

export default function Login() {
  const navigation = useNavigation();
  const { signIn } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if(!email || !password) {
      Toast.show({
        type: 'info',
        text1: 'Atenção',
        text2: 'Por favor, preencha e-mail e senha.',
        position: 'top'
      });
      return;
    }
    setLoading(true);
    try {
      await signIn(email, password);
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Falha na autenticação.";
      Toast.show({
        type: 'error',
        text1: 'Erro no Login',
        text2: errorMessage,
        position: 'top'
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <ScrollView contentContainerStyle={scrollContent} keyboardShouldPersistTaps="handled">
        <View style={container}>
          
          <View style={headerContainer}>
            <Image source={require('../../../assets/images/CryptowatcherIcon.png')} style={logoIcon} />
            <Text style={title}>CryptoWatcher</Text>
            <Text style={subtitle}>Monitore o mercado. Entre agora.</Text>
          </View>

          <View style={inputContainer}>
            <Feather name="mail" size={20} color={COLORS.textSecondary} style={inputIcon} />
            <TextInput
              style={inputField}
              placeholder="E-mail"
              placeholderTextColor={COLORS.textSecondary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={inputContainer}>
            <Feather name="lock" size={20} color={COLORS.textSecondary} style={inputIcon} />
            <TextInput
              style={inputField}
              placeholder="Senha"
              placeholderTextColor={COLORS.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!isPasswordVisible}
            />
            <TouchableOpacity
              onPress={() => setIsPasswordVisible(!isPasswordVisible)}
              style={passwordToggleBtn}
            >
               <Feather
                 name={isPasswordVisible ? "eye-off" : "eye"}
                 size={20}
                 color={COLORS.textSecondary}
               />
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={forgotPasswordBtn} 
            onPress={() => navigation.navigate('PasswordRecover')}
          >
            <Text style={forgotPasswordText}>Esqueceu a senha?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={button} onPress={handleLogin} activeOpacity={0.8}>
            {loading ? <ActivityIndicator color="#fff"/> : <Text style={buttonText}>ENTRAR</Text>}
          </TouchableOpacity>

          <TouchableOpacity style={registerButton} onPress={() => navigation.navigate('Register')}>
            <Text style={registerTextCommon}>Não tem conta? </Text>
            <Text style={registerTextLink}>Cadastre-se</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}