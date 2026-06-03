import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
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

import api from '../../services/api';

import {
  COLORS,
  button, buttonText, container,
  headerContainer,
  inputContainer, inputField, inputIcon,
  logoIcon,
  passwordToggleBtn,
  registerButton, registerTextLink,
  scrollContent,
  subtitle, title
} from './style';

export default function RecoverPassword() {
  const navigation = useNavigation();
  
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);

  const [securityData, setSecurityData] = useState({ hash: null, expiry: null });

  async function handleSendCode() {
    if (!email) {
      Toast.show({ type: 'info', text1: 'Atenção', text2: 'Informe seu e-mail.' });
      return;
    }

    setLoading(true);
    try {
      const response = await api.get('auth/password-recover', { params: { email } });
      
      setSecurityData({ 
        hash: response.data.hash, 
        expiry: response.data.expiry    
      });
      
      setStep(2);
      Toast.show({ type: 'success', text1: 'Código Enviado', text2: 'Verifique seu e-mail.' });

    } catch (error) {
      const msg = error.response?.data?.message || 'Falha ao enviar código.';
      Toast.show({ type: 'error', text1: 'Erro', text2: msg });
    } finally {
      setLoading(false);
    }
  }

  async function handleResetPassword() {
    if (!code || !newPassword || !confirmPassword) {
      Toast.show({ type: 'info', text1: 'Atenção', text2: 'Preencha todos os campos.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      Toast.show({ type: 'error', text1: 'Erro', text2: 'As senhas não coincidem.' });
      return;
    }

    setLoading(true);
    try {
      const payload = {
        email,
        code,
        newPassword,
        hash: securityData.hash,
        expiry: securityData.expiry
      };

      await api.patch('auth/password-recover', payload);

      Toast.show({ type: 'success', text1: 'Sucesso!', text2: 'Senha redefinida. Faça login.' });
      navigation.navigate('Login');

    } catch (error) {
      const msg = error.response?.data?.message || 'Código inválido ou expirado.';
      Toast.show({ type: 'error', text1: 'Erro', text2: msg });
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
            <Text style={title}>Recuperar Senha</Text>
            <Text style={subtitle}>
              {step === 1 
                ? 'Informe seu e-mail para receber o código.' 
                : 'Insira o código recebido e a nova senha.'}
            </Text>
          </View>

          {step === 1 && (
            <>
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

              <TouchableOpacity style={button} onPress={handleSendCode} activeOpacity={0.8} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff"/> : <Text style={buttonText}>ENVIAR CÓDIGO</Text>}
              </TouchableOpacity>

              <TouchableOpacity style={registerButton} onPress={() => navigation.goBack()}>
                <Text style={registerTextLink}>Voltar para o Login</Text>
              </TouchableOpacity>
            </>
          )}

          {step === 2 && (
            <>
              <View style={inputContainer}>
                <Feather name="key" size={20} color={COLORS.textSecondary} style={inputIcon} />
                <TextInput
                  style={inputField}
                  placeholder="Código (6 dígitos)"
                  placeholderTextColor={COLORS.textSecondary}
                  value={code}
                  onChangeText={setCode}
                  keyboardType="number-pad"
                  maxLength={6}
                />
              </View>

              <View style={inputContainer}>
                <Feather name="lock" size={20} color={COLORS.textSecondary} style={inputIcon} />
                <TextInput
                  style={inputField}
                  placeholder="Nova Senha"
                  placeholderTextColor={COLORS.textSecondary}
                  value={newPassword}
                  onChangeText={setNewPassword}
                  secureTextEntry={!isPasswordVisible}
                />
                <TouchableOpacity
                  onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                  style={passwordToggleBtn}
                >
                   <Feather name={isPasswordVisible ? "eye-off" : "eye"} size={20} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>

              <View style={inputContainer}>
                <Feather name="check-circle" size={20} color={COLORS.textSecondary} style={inputIcon} />
                <TextInput
                  style={inputField}
                  placeholder="Confirmar Senha"
                  placeholderTextColor={COLORS.textSecondary}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!isConfirmPasswordVisible}
                />
                <TouchableOpacity
                  onPress={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}
                  style={passwordToggleBtn}
                >
                   <Feather name={isConfirmPasswordVisible ? "eye-off" : "eye"} size={20} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={button} onPress={handleResetPassword} activeOpacity={0.8} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff"/> : <Text style={buttonText}>REDEFINIR SENHA</Text>}
              </TouchableOpacity>

              <TouchableOpacity style={registerButton} onPress={() => setStep(1)}>
                <Text style={registerTextLink}>Reenviar código / Voltar</Text>
              </TouchableOpacity>
            </>
          )}

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}