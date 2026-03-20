import React, { useContext, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeModeContext } from '../../App';
import { Colors } from '../../constants/colors';
import { GlobalStyles } from '../../styles/global';
import { Ionicons } from '@expo/vector-icons';

export default function WalletScreen() {
  const { isSafeMode } = useContext(SafeModeContext);
  const [balance, setBalance] = useState(1250);
  const [showQR, setShowQR] = useState(false);

  // Transacciones recientes
  const transactions = [
    {
      id: 1,
      type: 'earned',
      amount: 100,
      description: 'Completar módulo DSDR',
      date: 'Hoy, 10:30',
      icon: 'school',
    },
    {
      id: 2,
      type: 'earned',
      amount: 50,
      description: 'Crear video educativo',
      date: 'Ayer, 15:45',
      icon: 'videocam',
    },
    {
      id: 3,
      type: 'spent',
      amount: -25,
      description: 'Canje por megas',
      date: '20 Mar, 09:15',
      icon: 'wifi',
    },
    {
      id: 4,
      type: 'earned',
      amount: 80,
      description: 'Completar módulo Consentimiento',
      date: '19 Mar, 14:20',
      icon: 'school',
    },
    {
      id: 5,
      type: 'bonus',
      amount: 200,
      description: 'Bono por nivel 3',
      date: '18 Mar, 08:00',
      icon: 'gift',
    },
  ];

  // Items para canjear
  const redeemItems = [
    {
      id: 1,
      title: 'Paquete de Megas',
      description: '1GB de datos móviles',
      price: 50,
      icon: 'wifi',
      color: Colors.info,
    },
    {
      id: 2,
      title: 'Material Escolar',
      description: 'Cuaderno y bolígrafos',
      price: 100,
      icon: 'book',
      color: Colors.success,
    },
    {
      id: 3,
      title: 'Vale de Comida',
      description: 'Almuerzo en comedor',
      price: 150,
      icon: 'restaurant',
      color: Colors.amberYellow,
    },
    {
      id: 4,
      title: 'Dinero en Efectivo',
      description: 'Bs. 10 via QR',
      price: 200,
      icon: 'cash',
      color: Colors.primaryPurple,
    },
  ];

  const renderTransactionItem = ({ item }: { item: any }) => (
    <View
      style={[
        GlobalStyles.rowBetween,
        GlobalStyles.mb12,
        {
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: isSafeMode ? Colors.safeBorder : Colors.border,
        }
      ]}
    >
      <View style={[GlobalStyles.row]}>
        <View style={{
          width: 40,
          height: 40,
          backgroundColor: `${item.type === 'earned' ? Colors.success : item.type === 'bonus' ? Colors.amberYellow : Colors.danger}20`,
          borderRadius: 20,
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12,
        }}>
          <Ionicons 
            name={item.icon as any} 
            size={20} 
            color={item.type === 'earned' ? Colors.success : item.type === 'bonus' ? Colors.amberYellow : Colors.danger} 
          />
        </View>
        
        <View>
          <Text style={[
            GlobalStyles.titleSmall,
            isSafeMode && GlobalStyles.safeText
          ]}>
            {item.description}
          </Text>
          <Text style={[
            GlobalStyles.bodySmall,
            isSafeMode && GlobalStyles.safeText
          ]}>
            {item.date}
          </Text>
        </View>
      </View>
      
      <Text style={[
        GlobalStyles.titleSmall,
        { 
          color: item.amount > 0 ? Colors.success : Colors.danger,
          fontWeight: '600',
        }
      ]}>
        {item.amount > 0 ? '+' : ''}{item.amount} tokens
      </Text>
    </View>
  );

  const renderRedeemItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[
        GlobalStyles.card,
        isSafeMode && GlobalStyles.safeCard,
        GlobalStyles.mb12,
        { width: '48%' }
      ]}
      onPress={() => {
        if (balance >= item.price) {
          setBalance(balance - item.price);
          // Aquí iría la lógica de canje real
        }
      }}
    >
      <View style={{
        width: 60,
        height: 60,
        backgroundColor: `${item.color}20`,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
        alignSelf: 'center',
      }}>
        <Ionicons name={item.icon as any} size={32} color={item.color} />
      </View>
      
      <Text style={[
        GlobalStyles.titleSmall,
        isSafeMode && GlobalStyles.safeText,
        GlobalStyles.textCenter,
        GlobalStyles.mb8
      ]}>
        {item.title}
      </Text>
      
      <Text style={[
        GlobalStyles.bodySmall,
        isSafeMode && GlobalStyles.safeText,
        GlobalStyles.textCenter,
        GlobalStyles.mb12
      ]}>
        {item.description}
      </Text>
      
      <View style={[GlobalStyles.rowCenter]}>
        <Ionicons name="cash" size={16} color={Colors.amberYellow} />
        <Text style={[
          GlobalStyles.titleSmall,
          { color: Colors.amberYellow, marginLeft: 4 }
        ]}>
          {item.price}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView 
      style={isSafeMode ? GlobalStyles.safeContainer : GlobalStyles.container}
      contentContainerStyle={GlobalStyles.contentContainer}
    >
      {/* Header */}
      <View style={GlobalStyles.mb24}>
        <Text style={[
          GlobalStyles.titleLarge,
          isSafeMode && GlobalStyles.safeText
        ]}>
          Billetera Web3
        </Text>
        <Text style={[
          GlobalStyles.bodyMedium,
          isSafeMode && GlobalStyles.safeText
        ]}>
          Gestiona tus tokens y canjea recompensas
        </Text>
      </View>

      {/* Balance principal */}
      <View style={[
        GlobalStyles.card,
        isSafeMode && GlobalStyles.safeCard,
        GlobalStyles.mb24,
        { alignItems: 'center' }
      ]}>
        <Text style={[
          GlobalStyles.bodyMedium,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mb8
        ]}>
          Balance Total
        </Text>
        
        <Text style={[
          { fontSize: 48, fontWeight: 'bold' },
          { color: Colors.amberYellow },
          GlobalStyles.mb16
        ]}>
          {balance}
        </Text>
        
        <Text style={[
          GlobalStyles.bodyMedium,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mb24
        ]}>
          tokens VIGÍA
        </Text>
        
        <View style={[GlobalStyles.row, { gap: 12 }]}>
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: Colors.primaryPurple,
              paddingVertical: 12,
              paddingHorizontal: 16,
              borderRadius: 8,
              alignItems: 'center',
            }}
            onPress={() => setShowQR(!showQR)}
          >
            <Ionicons name="qr-code" size={20} color={Colors.pureWhite} />
            <Text style={[GlobalStyles.bodySmall, { color: Colors.pureWhite, marginTop: 4 }]}>
              {showQR ? 'OCULTAR QR' : 'MOSTRAR QR'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: Colors.lightViolet,
              paddingVertical: 12,
              paddingHorizontal: 16,
              borderRadius: 8,
              alignItems: 'center',
            }}
          >
            <Ionicons name="swap-horizontal" size={20} color={Colors.pureWhite} />
            <Text style={[GlobalStyles.bodySmall, { color: Colors.pureWhite, marginTop: 4 }]}>
              TRANSFERIR
            </Text>
          </TouchableOpacity>
        </View>
        
        {/* QR Code (simulado) */}
        {showQR && (
          <View style={{
            marginTop: 24,
            padding: 20,
            backgroundColor: Colors.pureWhite,
            borderRadius: 12,
            alignItems: 'center',
          }}>
            <View style={{
              width: 200,
              height: 200,
              backgroundColor: Colors.textPrimary,
              borderRadius: 8,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}>
              <Text style={{ color: Colors.pureWhite, fontSize: 12 }}>
                QR CODE SIMULADO
              </Text>
              <Text style={{ color: Colors.pureWhite, fontSize: 10, marginTop: 8 }}>
                Dirección: 0xVIGIA...
              </Text>
            </View>
            <Text style={[GlobalStyles.bodySmall, { color: Colors.textSecondary }]}>
              Escanea para recibir tokens
            </Text>
          </View>
        )}
      </View>

      {/* Canjear recompensas */}
      <Text style={[
        GlobalStyles.titleMedium,
        isSafeMode && GlobalStyles.safeText,
        GlobalStyles.mb16
      ]}>
        Canjear Recompensas
      </Text>
      
      <View style={[GlobalStyles.rowBetween, { flexWrap: 'wrap', marginBottom: 24 }]}>
        {redeemItems.map((item) => (
          <View key={item.id} style={{ width: '48%' }}>
            {renderRedeemItem({ item })}
          </View>
        ))}
      </View>

      {/* Transacciones recientes */}
      <Text style={[
        GlobalStyles.titleMedium,
        isSafeMode && GlobalStyles.safeText,
        GlobalStyles.mb16
      ]}>
        Transacciones Recientes
      </Text>
      
      <View style={[
        GlobalStyles.card,
        isSafeMode && GlobalStyles.safeCard,
        GlobalStyles.mb40
      ]}>
        {transactions.map((transaction) => (
          <View key={transaction.id}>
            {renderTransactionItem({ item: transaction })}
          </View>
        ))}
        
        <TouchableOpacity
          style={[GlobalStyles.rowCenter, { paddingTop: 16 }]}
        >
          <Text style={[
            GlobalStyles.bodyMedium,
            { color: Colors.primaryPurple, fontWeight: '600' }
          ]}>
            VER TODAS LAS TRANSACCIONES
          </Text>
          <Ionicons name="chevron-forward" size={16} color={Colors.primaryPurple} />
        </TouchableOpacity>
      </View>

      {/* Información Web3 */}
      <View style={[
        GlobalStyles.card,
        isSafeMode && GlobalStyles.safeCard,
        { backgroundColor: `${Colors.info}10` }
      ]}>
        <View style={[GlobalStyles.row, GlobalStyles.mb12]}>
          <Ionicons name="information-circle" size={24} color={Colors.info} />
          <Text style={[
            GlobalStyles.titleSmall,
            isSafeMode && GlobalStyles.safeText,
            { marginLeft: 8 }
          ]}>
            Tecnología Web3
          </Text>
        </View>
        
        <Text style={[
          GlobalStyles.bodySmall,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mb8
        ]}>
          • Billetera integrada con Reown AppKit
        </Text>
        <Text style={[
          GlobalStyles.bodySmall,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mb8
        ]}>
          • Sin frases semilla ni complicaciones
        </Text>
        <Text style={[
          GlobalStyles.bodySmall,
          isSafeMode && GlobalStyles.safeText
        ]}>
          • Canje legal por Bs. según regulación BCB
        </Text>
      </View>
    </ScrollView>
  );
}