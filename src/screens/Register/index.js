import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import {
  ActivityIndicator,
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
  backButton,
  button, buttonText,
  checkboxIcon,
  container,
  headerContainer,
  inputContainer, inputField, inputIcon,
  loginLinkButton, loginLinkTextCommon, loginLinkTextHighlight,
  passwordToggleBtn,
  scrollContent,
  subtitle,
  termsContainer,
  termsText,
  title
} from './style';

export default function Register() {
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!name || !email || !password) {
      Toast.show({
        type: 'info',
        text1: 'Atenção',
        text2: 'Preencha todos os campos',
        position: 'top'
      });
      return;
    }
    
    if (!agreedToTerms) {
        Toast.show({
          type: 'info',
          text1: 'Atenção',
          text2: 'Você precisa concordar com os Termos de Uso.',
          position: 'top'
        });
        return;
    }

    setLoading(true);
    try {
      await api.post('/auth/register', { name, email, password });
      Toast.show({
        type: 'success',
        text1: 'Sucesso',
        text2: 'Conta criada! Faça login agora.',
        position: 'top'
      });
      navigation.goBack();
    } catch (error) {
      const msg = error.response?.data?.message || "Erro ao criar conta.";
      const titleErr = error.response?.data?.title || "Erro no Cadastro";
      Toast.show({
        type: 'error',
        text1: titleErr,
        text2: msg,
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
            <TouchableOpacity onPress={() => navigation.goBack()} style={backButton}>
                <Feather name="arrow-left" size={28} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <Text style={title}>Crie sua conta</Text>
            <Text style={subtitle}>Comece a vigiar suas criptos hoje.</Text>
          </View>

          <View style={inputContainer}>
            <Feather name="user" size={20} color={COLORS.textSecondary} style={inputIcon} />
            <TextInput
              style={inputField}
              placeholder="Nome Completo"
              placeholderTextColor={COLORS.textSecondary}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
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

          <TouchableOpacity style={termsContainer} onPress={() => setAgreedToTerms(!agreedToTerms)} activeOpacity={1}>
            <Feather 
                name={agreedToTerms ? "check-square" : "square"} 
                size={24} 
                color={agreedToTerms ? COLORS.primary : COLORS.textSecondary}
                style={checkboxIcon}
            />
            <Text style={termsText}>Li e concordo com os Termos de Uso e Política de Privacidade.</Text>
          </TouchableOpacity>

          <TouchableOpacity style={button} onPress={handleRegister} activeOpacity={0.8}>
            {loading ? <ActivityIndicator color="#fff"/> : <Text style={buttonText}>CADASTRAR</Text>}
          </TouchableOpacity>

          <TouchableOpacity style={loginLinkButton} onPress={() => navigation.goBack()}>
            <Text style={loginLinkTextCommon}>Já possui cadastro? </Text>
            <Text style={loginLinkTextHighlight}>Faça Login</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}