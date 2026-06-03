import { Feather } from '@expo/vector-icons';
import { Text, View } from 'react-native';

// Cores do seu tema
const COLORS = {
  background: '#323436ff',
  border: '#45484bff',
  text: '#FFFFFF',
  subtext: '#8E8E93',
  success: '#4ade80',
  error: '#f87171',
  info: '#0A84FF'
};

/* Componente Base para o Toast */
const CustomToast = ({ text1, text2, icon, color }) => (
  <View style={{
    height: 60,
    width: '90%',
    backgroundColor: COLORS.background,
    borderRadius: 16,
    borderLeftWidth: 6,
    borderLeftColor: color, // A cor lateral muda conforme o tipo
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    // Sombras para dar destaque (elevation para Android, shadow para iOS)
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  }}>
    <Feather name={icon} size={24} color={color} style={{ marginRight: 12 }} />
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Text style={{ color: COLORS.text, fontWeight: '700', fontSize: 14 }}>
        {text1}
      </Text>
      {text2 && (
        <Text style={{ color: COLORS.subtext, fontSize: 12, marginTop: 2 }}>
          {text2}
        </Text>
      )}
    </View>
  </View>
);

/* Exporta a configuração para o App.js */
export const toastConfig = {
  success: ({ text1, text2 }) => (
    <CustomToast text1={text1} text2={text2} icon="check-circle" color={COLORS.success} />
  ),
  error: ({ text1, text2 }) => (
    <CustomToast text1={text1} text2={text2} icon="alert-triangle" color={COLORS.error} />
  ),
  info: ({ text1, text2 }) => (
    <CustomToast text1={text1} text2={text2} icon="info" color={COLORS.info} />
  )
};