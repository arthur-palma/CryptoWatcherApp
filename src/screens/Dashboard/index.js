import { Feather } from '@expo/vector-icons';
import { useContext, useEffect, useState } from 'react';
import { RefreshControl, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import DraggableFlatList from 'react-native-draggable-flatlist';
import { FlatList as GestureFlatList, GestureHandlerRootView } from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';

import AlertCard from '../../components/AlertCard/AlertCard';
import CreateAlertModal from '../../components/CreateAlertModal/CreateAlertModal';
import { Alert } from '../../components/CustomAlert/CustomAlert';
import { AuthContext } from '../../contexts/AuthContext';
import api from '../../services/api';
import {
  bottomNav,
  COLORS,
  container,
  contentContainer,
  emptyText,
  fab,
  header,
  logoutButton,
  navItem,
  navText,
  navTextActive,
  sectionTitle,
  tickerChangeDanger,
  tickerChangeSuccess,
  tickerContentContainer,
  tickerItemContainer,
  tickerPrice,
  tickerSeparator,
  tickerSymbol,
  tickerWrapper,
  welcomeText
} from './style';

export default function Dashboard() {
  const { signOut, user } = useContext(AuthContext);
  const [alerts, setAlerts] = useState([]);
  const [prices, setPrices] = useState({});
  const [tickerData, setTickerData] = useState([]); 
  const [refreshing, setRefreshing] = useState(false);
  const [createModalVisible, setCreateModalVisible] = useState(false);

  async function fetchCurrentPrices(alertsList) {
    if (!alertsList || alertsList.length === 0) return;
    const uniqueSymbols = [...new Set(alertsList.map(alert => alert.crypto))];
    const pricePromises = uniqueSymbols.map(async (symbol) => {
      try {
        const response = await api.get(`/cryptos/price/${symbol}`);
        return { symbol, price: response.data.price }; 
      } catch (error) { return { symbol, price: null }; }
    });
    const results = await Promise.all(pricePromises);
    const newPricesMap = {};
    results.forEach(item => { if (item.price !== null) newPricesMap[item.symbol] = item.price; });
    setPrices(prevPrices => ({ ...prevPrices, ...newPricesMap }));
  }

  async function loadTicker() {
    try {
      const response = await api.get('cryptos/top-ticker'); 
      const formattedTicker = response.data.map(item => {
        const priceFormatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(item.lastPrice);
        const changeVal = parseFloat(item.priceChangePercent);
        const changeFormatted = (changeVal > 0 ? '+' : '') + changeVal.toFixed(2) + '%';
        return { symbol: item.symbol.replace('USDT', ''), price: priceFormatted, change: changeFormatted, isPositive: changeVal >= 0 };
      });
      setTickerData(formattedTicker);
    } catch (error) { console.log("Erro ticker", error); }
  }

  async function loadAlerts() {
    setRefreshing(true);
    try {
      loadTicker();
      const response = await api.get('/alerts');
      const activeAlerts = response.data.filter(a => a.active !== false); 
      setAlerts(activeAlerts);
      fetchCurrentPrices(activeAlerts);
    } catch (error) { 
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Falha ao carregar os dados.',
        position: 'top'
      });
    } 
    finally { setRefreshing(false); }
  }

  async function handleTogglePause(id, isPaused) {
    try {
      setAlerts(prev => prev.map(alert => 
        alert.id === id ? { ...alert, paused: isPaused } : alert
      ));
      await api.patch(`/alerts/pause/${id}`);
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Não foi possível atualizar o status.',
        position: 'top'
      });
      loadAlerts(); 
    }
  }

  async function handleSoftDelete(id) {
    try {
      setAlerts(prev => prev.filter(alert => alert.id !== id));
      await api.patch(`/alerts/disable/${id}`);
      Toast.show({
        type: 'success',
        text1: 'Sucesso',
        text2: 'Alerta removido.',
        position: 'top'
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Erro ao desativar alerta.',
        position: 'top'
      });
      loadAlerts(); 
    }
  }

  async function handleUpdateAlert(id, data) {
    try {
      await api.put(`/alerts/${id}`, {
        operation: data.operation,
        targetPrice: data.targetPrice
      });
      setAlerts(prev => prev.map(alert => 
        alert.id === id 
          ? { ...alert, operation: data.operation, targetPrice: data.targetPrice } 
          : alert
      ));
    } catch (error) {
      throw error;
    }
  }

  function confirmDelete(id) {
    Alert.alert(
      "Desativar Alerta",
      "Tem certeza que deseja desativar este alerta permanentemente?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Desativar", 
          onPress: () => handleSoftDelete(id),
          style: "destructive" 
        }
      ]
    );
  }

  function handleSuccessOperation() { loadAlerts(); }
  
  useEffect(() => { loadAlerts(); }, []);

  const renderTickerItem = ({ item, index }) => (
    <View style={tickerItemContainer}>
      <Text style={tickerSymbol}>{item.symbol}: </Text>
      <Text style={tickerPrice}>{item.price} </Text>
      <Text style={item.isPositive ? tickerChangeSuccess : tickerChangeDanger}>({item.change})</Text>
      {index < tickerData.length - 1 && <View style={tickerSeparator} />}
    </View>
  );

  const renderTickerBar = () => (
    <View style={tickerWrapper}>
      <GestureFlatList
        data={tickerData}
        keyExtractor={(item) => item.symbol}
        renderItem={renderTickerItem}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={tickerContentContainer}
      />
    </View>
  );

  const renderListHeader = () => (
    <View>
      <View style={[header, { alignItems: 'center' }]}>
        <View style={{ flex: 1, marginRight: 10 }}>
          <Text style={welcomeText} numberOfLines={2} adjustsFontSizeToFit>
            Olá, {user?.name.split(' ')[0]}!
          </Text>
        </View>

        <TouchableOpacity onPress={signOut} style={logoutButton}>
          <Feather name="log-out" size={26} color={COLORS.textSecondary} style={{ transform: [{ rotateY: '180deg' }] }} />
        </TouchableOpacity>
      </View>
      
      {renderTickerBar()}
      <Text style={sectionTitle}>Meus Alertas Ativos</Text>
    </View>
  );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={container}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
        
        <View style={[contentContainer, { flex: 1 }]}>
          <DraggableFlatList
            data={alerts}
            onDragEnd={({ data }) => setAlerts(data)}
            keyExtractor={(item) => String(item.id)}
            ListHeaderComponent={renderListHeader}
            renderItem={({ item, drag, isActive }) => (
              <AlertCard 
                item={item} 
                onTogglePause={handleTogglePause} 
                onDelete={confirmDelete}
                onUpdate={handleUpdateAlert}
                currentPrice={prices[item.crypto]}
                drag={drag}
                isActive={isActive}
              />
            )}
            refreshControl={
              <RefreshControl 
                refreshing={refreshing} 
                onRefresh={loadAlerts} 
                tintColor={COLORS.primary}
                progressViewOffset={20} 
              />
            }
            ListEmptyComponent={<Text style={emptyText}>Nenhum alerta ativo.</Text>}
            contentContainerStyle={{ paddingBottom: 120 }}
            showsVerticalScrollIndicator={false}
          />
        </View>

        <TouchableOpacity style={fab} onPress={() => setCreateModalVisible(true)} activeOpacity={0.8}>
          <Feather name="plus" size={32} color={COLORS.textPrimary} />
        </TouchableOpacity>

        <View style={bottomNav}>
          <TouchableOpacity style={navItem} activeOpacity={0.7}>
            <Feather name="home" size={24} color={COLORS.primary} />
            <Text style={[navText, navTextActive]}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={navItem} onPress={() => Toast.show({ type: 'info', text1: 'Em breve', text2: 'Funcionalidade em desenvolvimento', position: 'bottom' })} activeOpacity={0.7}>
            <Feather name="search" size={24} color={COLORS.textSecondary} />
            <Text style={navText}>Pesquisar</Text>
          </TouchableOpacity>
        </View>

        <CreateAlertModal 
          visible={createModalVisible} 
          onClose={() => setCreateModalVisible(false)} 
          onSuccess={handleSuccessOperation}
        />
      </View>
    </GestureHandlerRootView>
  );
}