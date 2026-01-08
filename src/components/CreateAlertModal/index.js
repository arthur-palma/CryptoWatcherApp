import { Picker } from '@react-native-picker/picker';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Modal, Platform, Text, TouchableOpacity, View } from 'react-native';
import api from '../../services/api';
import MyInput from '../Input';
import SearchableSelector from '../SearchableSelector';
import {
  buttonContainer,
  buttonText,
  cancelButton,
  inputLabel,
  modalContent,
  modalOverlay,
  modalTitle,
  pickerWrapper,
  saveButton,
  standardPicker
} from './style';

export default function CreateAlertModal({ visible, onClose, onSuccess }) {
  const [allPairs, setAllPairs] = useState({});
  const [cryptoList, setCryptoList] = useState([]);
  const [anchorList, setAnchorList] = useState([]);

  const [loadingCryptos, setLoadingCryptos] = useState(false);
  const [loadingSave, setLoadingSave] = useState(false);

  const [selectedCrypto, setSelectedCrypto] = useState('');
  const [selectedAnchor, setSelectedAnchor] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [operation, setOperation] = useState('BUY');

  useEffect(() => {
    if (visible) {
      loadCryptos();
    }
  }, [visible]);

  useEffect(() => {
    if (selectedCrypto && allPairs[selectedCrypto]) {
      setAnchorList(allPairs[selectedCrypto]);
      setSelectedAnchor(''); 
    } else {
      setAnchorList([]);
      setSelectedAnchor('');
    }
  }, [selectedCrypto]);

  const resetAndClose = () => {
    setSelectedCrypto('');
    setSelectedAnchor('');
    setTargetPrice('');
    setOperation('BUY');
    onClose();
  };

  async function loadCryptos() {
    setLoadingCryptos(true);
    try {
      const response = await api.get('/cryptos');
      const pairsObj = response.data.pairs;
      setAllPairs(pairsObj);
      setCryptoList(Object.keys(pairsObj).sort());
    } catch (error) {
      Alert.alert("Erro", "Falha ao carregar moedas.");
    } finally {
      setLoadingCryptos(false);
    }
  }

  async function handleCreate() {
    if (!selectedCrypto || !selectedAnchor || !targetPrice) {
      Alert.alert("Atenção", "Preencha todos os campos.");
      return;
    }

    const fullSymbol = `${selectedCrypto}${selectedAnchor}`;

    setLoadingSave(true);
    try {
      const priceWithDot = targetPrice.replace(',', '.');
      const finalPrice = parseFloat(priceWithDot);

      if (isNaN(finalPrice)) {
         Alert.alert("Erro", "Preço inválido.");
         setLoadingSave(false);
         return;
      }

      await api.post('/alerts', {
        crypto: fullSymbol,
        targetPrice: finalPrice, 
        operation: operation
      });
      
      onSuccess();
      resetAndClose();
    } catch (error) {
      const msg = error.response?.data?.message || "Erro ao criar alerta.";
      const title = error.response?.data?.title || "Erro";
      Alert.alert(title, msg);
    } finally {
      setLoadingSave(false);
    }
  }

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={resetAndClose}
    >
      <View style={modalOverlay}>
        <View style={modalContent}>
          <Text style={modalTitle}>Novo Alerta</Text>

          {loadingCryptos ? (
            <ActivityIndicator size="large" color="#2563EB" />
          ) : (
            <>
              <Text style={inputLabel}>Criptomoeda</Text>
              <SearchableSelector 
                placeholder="Selecione (Ex: BTC)"
                options={cryptoList}
                selectedValue={selectedCrypto}
                onSelect={setSelectedCrypto}
              />

              <Text style={inputLabel}>Moeda Base (Ancora)</Text>
              <SearchableSelector 
                placeholder={selectedCrypto ? "Selecione..." : "Selecione Cripto antes"}
                options={anchorList}
                selectedValue={selectedAnchor}
                onSelect={setSelectedAnchor}
              />

              <Text style={inputLabel}>Operação</Text>
              <View style={pickerWrapper}>
                <Picker
                  selectedValue={operation}
                  onValueChange={setOperation}
                  dropdownIconColor="#FFFFFF"
                  style={standardPicker}
                  itemStyle={{ color: '#FFFFFF' }} 
                >
                  <Picker.Item label="COMPRA (Avisar quando cair)" value="BUY" color={Platform.OS === 'android' ? "#000" : "#FFF"} />
                  <Picker.Item label="VENDA (Avisar quando subir)" value="SELL" color={Platform.OS === 'android' ? "#000" : "#FFF"} />
                </Picker>
              </View>

              <Text style={inputLabel}>Preço Alvo</Text>
              <MyInput 
                placeholder="R$ 0,00"
                value={targetPrice} 
                onChangeText={setTargetPrice}
                isCurrency={true}
                keyboardType="decimal-pad" 
              />

              <View style={buttonContainer}>
                <TouchableOpacity style={cancelButton} onPress={resetAndClose} activeOpacity={0.8}>
                  <Text style={buttonText}>Cancelar</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={saveButton} onPress={handleCreate} activeOpacity={0.8}>
                  {loadingSave ? <ActivityIndicator color="#FFF"/> : <Text style={buttonText}>Salvar</Text>}
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}