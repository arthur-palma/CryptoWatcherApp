import { useState } from 'react';
import { ActivityIndicator, Platform, Text, TouchableOpacity, View } from 'react-native';
import Toast from 'react-native-toast-message';
import Picker from '../CustomPicker/CustomPicker';

import MyInput from '../Input/Input';
import {
  buttonContainer,
  buttonText,
  cancelButton,
  editContainer,
  inputLabel,
  pickerWrapper,
  saveButton,
  standardPicker
} from './style';

export default function AlertEditForm({ initialData, onCancel, onSave }) {
  const [operation, setOperation] = useState(initialData.operation);
  const [targetPrice, setTargetPrice] = useState(String(initialData.targetPrice).replace('.', ','));
  const [loading, setLoading] = useState(false);

  async function handleSave() {
    setLoading(true);
    try {
      const priceWithDot = targetPrice.replace(',', '.');
      const finalPrice = parseFloat(priceWithDot);

      if (isNaN(finalPrice)) {
        Toast.show({
          type: 'error',
          text1: 'Erro',
          text2: 'Preço inválido.',
          position: 'top',
        });
        setLoading(false);
        return;
      }

      await onSave({
        operation,
        targetPrice: finalPrice
      });
      
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Falha ao salvar as alterações.',
        position: 'top',
      });
      setLoading(false);
    }
  }

  return (
    <View style={editContainer}>
      <Text style={[inputLabel, { marginTop: 0 }]}>Operação</Text>
      <View style={[pickerWrapper, { marginBottom: 10 }]}>
        <Picker
          selectedValue={operation}
          onValueChange={setOperation}
          dropdownIconColor="#FFFFFF"
          style={standardPicker}
          itemStyle={{ color: '#FFFFFF' }} 
        >
          <Picker.Item label="COMPRA (Queda)" value="BUY" color={Platform.OS === 'android' ? "#FFF" : "#FFF"} />
          <Picker.Item label="VENDA (Alta)" value="SELL" color={Platform.OS === 'android' ? "#FFF" : "#FFF"} />
        </Picker>
      </View>

      <Text style={inputLabel}>Novo Preço Alvo</Text>
      <MyInput 
        value={targetPrice} 
        onChangeText={setTargetPrice}
        isCurrency={true}
        keyboardType="decimal-pad"
        placeholder="0,00"
      />

      <View style={buttonContainer}>
        <TouchableOpacity 
          style={cancelButton} 
          onPress={onCancel}
        >
          <Text style={buttonText}>Cancelar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={saveButton} 
          onPress={handleSave}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" size="small"/>
          ) : (
            <Text style={buttonText}>Salvar</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}