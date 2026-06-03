import { TextInput } from 'react-native';
import { input, placeholderTextColor } from './style';

export default function MyInput({
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
  style,
  isCurrency = false
}) {

  if (isCurrency) {
    const handleCurrencyChange = (text) => {
      if (text === '') {
        onChangeText(text);
        return;
      }

      let normalizedText = text.replace('.', ',');

      if (normalizedText.startsWith(',')) {
        normalizedText = '0' + normalizedText;
      }
      
      const regex = /^\d+(,\d{0,6})?$/;

      if (regex.test(normalizedText)) {
        onChangeText(normalizedText);
      }
    };

    return (
      <TextInput
        style={[input, style]}
        placeholder={placeholder}
        placeholderTextColor={placeholderTextColor}
        value={value}
        onChangeText={handleCurrencyChange} 
        keyboardType="decimal-pad" 
      />
    );
  }

  return (
    <TextInput
      style={[input, style]}
      placeholder={placeholder}
      placeholderTextColor={placeholderTextColor}
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
    />
  );
}