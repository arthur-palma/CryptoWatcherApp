import { memo, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import Toast from 'react-native-toast-message';
import api from '../../services/api';
import Picker from '../CustomPicker/CustomPicker';
import MyInput from '../Input/Input';
import {
  buttonContainer,
  buttonText,
  cancelButton,
  changeCryptoButton,
  cryptoIcon,
  cryptoIconFallback,
  cryptoIconFallbackText,
  cryptoInfo,
  cryptoItem,
  cryptoPrice,
  cryptoPriceContainer,
  cryptoSymbol,
  getVariationStyle,
  inputLabel,
  listContainer,
  modalContent,
  modalOverlay,
  modalTitle,
  pickerWrapper,
  saveButton,
  searchInput,
  selectedCryptoDisplay,
  selectedCryptoInfo,
  selectedCryptoText,
  standardPicker
} from './style';

const CryptoListItem = memo(({ item, onPress, getIconUrl }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <TouchableOpacity style={cryptoItem} onPress={() => onPress(item)}>
      {!imageError ? (
        <Image 
          source={{ uri: getIconUrl(item.symbol) }} 
          style={cryptoIcon}
          resizeMode="contain"
          onError={() => setImageError(true)}
        />
      ) : (
        <View style={cryptoIconFallback}>
          <Text style={cryptoIconFallbackText}>{item.symbol[0]}</Text>
        </View>
      )}

      <View style={cryptoInfo}>
        <Text style={cryptoSymbol}>{item.symbol}</Text>
      </View>

      <View style={cryptoPriceContainer}>
        <Text style={cryptoPrice}>
          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}
        </Text>
        <Text style={getVariationStyle(item.change24h)}>
          {item.change24h > 0 ? '+' : ''}{item.change24h?.toFixed(2)}%
        </Text>
      </View>
    </TouchableOpacity>
  );
});

export default function CreateAlertModal({ visible, onClose, onSuccess }) {
  const [cryptoList, setCryptoList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [searchText, setSearchText] = useState('');

  const [loadingCryptos, setLoadingCryptos] = useState(false);
  const [loadingSave, setLoadingSave] = useState(false);

  const [selectedCryptoObj, setSelectedCryptoObj] = useState(null);
  const [targetPrice, setTargetPrice] = useState('');
  const [operation, setOperation] = useState('BUY');

  useEffect(() => {
    if (visible) {
      loadCryptos();
    } else {
        resetInternalState();
    }
  }, [visible]);

  useEffect(() => {
    if (searchText === '') {
      setFilteredList(cryptoList);
    } else {
      const filtered = cryptoList.filter(item => 
        item.symbol.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredList(filtered);
    }
  }, [searchText, cryptoList]);

  const resetInternalState = () => {
    setSelectedCryptoObj(null);
    setTargetPrice('');
    setOperation('BUY');
    setSearchText('');
  };

  const handleClose = () => {
    resetInternalState();
    onClose();
  };

  const getIconUrl = (symbol) => 
    `https://assets.coincap.io/assets/icons/${symbol.toLowerCase()}@2x.png`;

  async function loadCryptos() {
    setLoadingCryptos(true);
    try {
      const response = await api.get('/cryptos/ticker'); 
      
      const formattedData = response.data
        .filter(item => item.symbol && item.symbol.endsWith('BRL'))
        .map((item, index) => ({
          id: item.symbol,
          symbol: item.symbol.replace('BRL', ''), 
          price: parseFloat(item.lastPrice),
          change24h: parseFloat(item.priceChangePercent),
          volume: parseFloat(item.quoteVolume)
        }))
        .sort((a, b) => b.volume - a.volume); 

      setCryptoList(formattedData);
      setFilteredList(formattedData);
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Falha ao carregar cotações.',
        position: 'top',
      });
    } finally {
      setLoadingCryptos(false);
    }
  }

  async function handleCreate() {
    if (!selectedCryptoObj || !targetPrice) {
      Toast.show({
        type: 'info',
        text1: 'Atenção',
        text2: 'Preencha o preço alvo.',
        position: 'top',
      });
      return;
    }

    const fullSymbol = `${selectedCryptoObj.symbol}BRL`;

    setLoadingSave(true);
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
         setLoadingSave(false);
         return;
      }

      await api.post('/alerts', {
        crypto: fullSymbol,
        targetPrice: finalPrice, 
        operation: operation
      });
      
      Toast.show({
        type: 'success',
        text1: 'Sucesso',
        text2: 'Alerta criado com sucesso!',
        position: 'top',
      });

      onSuccess();
      handleClose();
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Erro ao criar alerta.',
        position: 'top',
      });
    } finally {
      setLoadingSave(false);
    }
  }

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={handleClose}
    >
      <View style={modalOverlay}>
        <View style={modalContent}>
          <Text style={modalTitle}>
            {selectedCryptoObj ? 'Configurar Alerta' : 'Selecione a Cripto'}
          </Text>

          {loadingCryptos ? (
            <ActivityIndicator size="large" color="#2563EB" style={{ marginVertical: 20 }} />
          ) : (
            <>
              {!selectedCryptoObj && (
                <>
                  <TextInput 
                    style={searchInput}
                    placeholder="Buscar moeda..."
                    placeholderTextColor="#A0A0B0"
                    value={searchText}
                    onChangeText={setSearchText}
                  />
                  <View style={listContainer}>
                    <FlatList
                      data={filteredList}
                      keyExtractor={(item) => item.id}
                      renderItem={({ item }) => (
                        <CryptoListItem 
                          item={item} 
                          onPress={(selectedItem) => {
                             setSelectedCryptoObj(selectedItem);
                             setTargetPrice(String(selectedItem.price).replace('.', ','));
                          }}
                          getIconUrl={getIconUrl}
                        />
                      )}
                      showsVerticalScrollIndicator={false}
                      initialNumToRender={10}
                      maxToRenderPerBatch={10}
                      windowSize={5} 
                      removeClippedSubviews={true}
                    />
                  </View>
                  <View style={buttonContainer}>
                     <TouchableOpacity style={cancelButton} onPress={handleClose}>
                        <Text style={buttonText}>Fechar</Text>
                     </TouchableOpacity>
                  </View>
                </>
              )}

              {selectedCryptoObj && (
                <>
                  <View style={selectedCryptoDisplay}>
                    <View style={selectedCryptoInfo}>
                        <Image 
                            source={{ uri: getIconUrl(selectedCryptoObj.symbol) }} 
                            style={[cryptoIcon, { width: 30, height: 30 }]}
                            resizeMode="contain"
                        />
                        <View>
                            <Text style={selectedCryptoText}>{selectedCryptoObj.symbol} / BRL</Text>
                            <Text style={{color: '#A0A0B0', fontSize: 12}}>
                                Atual: {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(selectedCryptoObj.price)}
                            </Text>
                        </View>
                    </View>
                    <TouchableOpacity onPress={() => setSelectedCryptoObj(null)}>
                        <Text style={changeCryptoButton}>Trocar</Text>
                    </TouchableOpacity>
                  </View>

                  <Text style={inputLabel}>Operação</Text>
                  <View style={pickerWrapper}>
                    <Picker
                      selectedValue={operation}
                      onValueChange={setOperation}
                      dropdownIconColor="#FFFFFF"
                      style={standardPicker}
                      itemStyle={{ color: '#FFFFFF' }} 
                    >
                      <Picker.Item label="Avisar Queda" value="BUY" color={Platform.OS === 'android' ? "#FFF" : "#FFF"} />
                      <Picker.Item label="Avisar Alta" value="SELL" color={Platform.OS === 'android' ? "#FFF" : "#FFF"} />
                    </Picker>
                  </View>

                  <Text style={inputLabel}>Preço Alvo (R$)</Text>
                  <MyInput 
                    placeholder="R$ 0,00"
                    value={targetPrice} 
                    onChangeText={setTargetPrice}
                    isCurrency={true}
                    keyboardType="decimal-pad" 
                  />

                  <View style={buttonContainer}>
                    <TouchableOpacity style={cancelButton} onPress={handleClose} activeOpacity={0.8}>
                      <Text style={buttonText}>Cancelar</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={saveButton} onPress={handleCreate} activeOpacity={0.8}>
                      {loadingSave ? <ActivityIndicator color="#FFF"/> : <Text style={buttonText}>Salvar</Text>}
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}