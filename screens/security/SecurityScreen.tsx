import React, { useContext, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeModeContext } from '../../App';
import { Colors } from '../../constants/colors';
import { GlobalStyles } from '../../styles/global';
import { Ionicons } from '@expo/vector-icons';

export default function SecurityScreen() {
  const { isSafeMode, toggleSafeMode } = useContext(SafeModeContext);
  const [securitySettings, setSecuritySettings] = useState({
    autoDestroyHistory: true,
    encryptMessages: true,
    hideAppIcon: false,
    fakeCalculator: true,
    emergencyContacts: true,
    locationSharing: false,
  });

  // Contactos de emergencia
  const emergencyContacts = [
    { id: 1, name: 'Línea 800', number: '800-10-3054', type: 'violencia' },
    { id: 2, name: 'FELCV', number: '800-14-0348', type: 'legal' },
    { id: 3, name: 'SLIM', number: '2-222-0852', type: 'salud' },
    { id: 4, name: 'Amiga', number: '***-***-****', type: 'personal' },
  ];

  // Rutas de escape seguras
  const safeRoutes = [
    { id: 1, name: 'Centro de Salud más cercano', distance: '1.2 km', status: 'abierto' },
    { id: 2, name: 'Comisaría FELCV', distance: '2.5 km', status: '24/7' },
    { id: 3, name: 'Refugio Temporal', distance: '3.8 km', status: 'disponible' },
    { id: 4, name: 'Farmacia', distance: '0.8 km', status: 'abierto' },
  ];

  const toggleSetting = (setting: keyof typeof securitySettings) => {
    setSecuritySettings(prev => ({
      ...prev,
      [setting]: !prev[setting],
    }));
  };

  const handleEmergencyCall = (contact: any) => {
    Alert.alert(
      'Llamada de Emergencia',
      `¿Llamar a ${contact.name} (${contact.number})?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Llamar', 
          style: 'destructive',
          onPress: () => {
            // Aquí iría la lógica para realizar la llamada
            Alert.alert('Llamada simulada', `Llamando a ${contact.name}...`);
          }
        },
      ]
    );
  };

  const handlePanicButton = () => {
    Alert.alert(
      '¡ALERTA DE PÁNICO!',
      'Se activará el modo seguro máximo:\n\n• Historial auto-destruido\n• App camuflada\n• SMS de emergencia enviado\n• Ubicación compartida',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'ACTIVAR', 
          style: 'destructive',
          onPress: () => {
            toggleSafeMode();
            // Activar todas las medidas de seguridad
            setSecuritySettings({
              autoDestroyHistory: true,
              encryptMessages: true,
              hideAppIcon: true,
              fakeCalculator: true,
              emergencyContacts: true,
              locationSharing: true,
            });
            Alert.alert('Modo Seguro Activado', 'Todas las medidas de protección están activas.');
          }
        },
      ]
    );
  };

  return (
    <ScrollView 
      style={isSafeMode ? GlobalStyles.safeContainer : GlobalStyles.container}
      contentContainerStyle={GlobalStyles.contentContainer}
    >
      {/* Header */}
      <View style={[GlobalStyles.rowBetween, GlobalStyles.mb24]}>
        <View>
          <Text style={[
            GlobalStyles.titleLarge,
            isSafeMode && GlobalStyles.safeText
          ]}>
            Modo Seguro
          </Text>
          <Text style={[
            GlobalStyles.bodyMedium,
            isSafeMode && GlobalStyles.safeText
          ]}>
            Protección offline-first para tu seguridad
          </Text>
        </View>
        
        <View style={[GlobalStyles.row]}>
          <Text style={[
            GlobalStyles.bodyMedium,
            isSafeMode && GlobalStyles.safeText,
            { marginRight: 8 }
          ]}>
            {isSafeMode ? 'ACTIVADO' : 'DESACTIVADO'}
          </Text>
          <Switch
            value={isSafeMode}
            onValueChange={toggleSafeMode}
            trackColor={{ false: Colors.border, true: Colors.primaryPurple }}
            thumbColor={Colors.pureWhite}
          />
        </View>
      </View>

      {/* Estado de seguridad */}
      <View style={[
        GlobalStyles.card,
        isSafeMode && GlobalStyles.safeCard,
        GlobalStyles.mb24,
        { borderLeftWidth: 4, borderLeftColor: isSafeMode ? Colors.success : Colors.warning }
      ]}>
        <View style={[GlobalStyles.rowBetween, GlobalStyles.mb16]}>
          <Text style={[
            GlobalStyles.titleMedium,
            isSafeMode && GlobalStyles.safeText
          ]}>
            Estado de Seguridad
          </Text>
          <View style={{
            paddingHorizontal: 12,
            paddingVertical: 6,
            backgroundColor: isSafeMode ? `${Colors.success}20` : `${Colors.warning}20`,
            borderRadius: 6,
          }}>
            <Text style={[
              GlobalStyles.bodySmall,
              { color: isSafeMode ? Colors.success : Colors.warning, fontWeight: '600' }
            ]}>
              {isSafeMode ? 'PROTEGIDA' : 'VULNERABLE'}
            </Text>
          </View>
        </View>
        
        <Text style={[
          GlobalStyles.bodyMedium,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mb16
        ]}>
          {isSafeMode 
            ? 'Todas las funciones de protección están activas. Tu privacidad está garantizada.'
            : 'El modo seguro está desactivado. Actívalo para protección completa.'}
        </Text>
        
        <View style={[GlobalStyles.row, { flexWrap: 'wrap', gap: 8 }]}>
          <View style={[GlobalStyles.row, {
            backgroundColor: `${securitySettings.autoDestroyHistory ? Colors.success : Colors.danger}20`,
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 4,
          }]}>
            <Ionicons 
              name={securitySettings.autoDestroyHistory ? 'checkmark-circle' : 'close-circle'} 
              size={16} 
              color={securitySettings.autoDestroyHistory ? Colors.success : Colors.danger} 
            />
            <Text style={[
              GlobalStyles.bodySmall,
              { color: securitySettings.autoDestroyHistory ? Colors.success : Colors.danger, marginLeft: 4 }
            ]}>
              Auto-destrucción
            </Text>
          </View>
          
          <View style={[GlobalStyles.row, {
            backgroundColor: `${securitySettings.encryptMessages ? Colors.success : Colors.danger}20`,
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 4,
          }]}>
            <Ionicons 
              name={securitySettings.encryptMessages ? 'checkmark-circle' : 'close-circle'} 
              size={16} 
              color={securitySettings.encryptMessages ? Colors.success : Colors.danger} 
            />
            <Text style={[
              GlobalStyles.bodySmall,
              { color: securitySettings.encryptMessages ? Colors.success : Colors.danger, marginLeft: 4 }
            ]}>
              Encriptación E2EE
            </Text>
          </View>
          
          <View style={[GlobalStyles.row, {
            backgroundColor: `${securitySettings.fakeCalculator ? Colors.success : Colors.danger}20`,
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 4,
          }]}>
            <Ionicons 
              name={securitySettings.fakeCalculator ? 'checkmark-circle' : 'close-circle'} 
              size={16} 
              color={securitySettings.fakeCalculator ? Colors.success : Colors.danger} 
            />
            <Text style={[
              GlobalStyles.bodySmall,
              { color: securitySettings.fakeCalculator ? Colors.success : Colors.danger, marginLeft: 4 }
            ]}>
              Camuflaje
            </Text>
          </View>
        </View>
      </View>

      {/* Botón de pánico */}
      <TouchableOpacity
        style={{
          backgroundColor: Colors.danger,
          paddingVertical: 24,
          paddingHorizontal: 32,
          borderRadius: 16,
          alignItems: 'center',
          marginBottom: 24,
        }}
        onPress={handlePanicButton}
      >
        <Ionicons name="alert-circle" size={48} color={Colors.pureWhite} />
        <Text style={[
          GlobalStyles.titleLarge,
          { color: Colors.pureWhite, marginTop: 16, marginBottom: 8 }
        ]}>
          BOTÓN DE PÁNICO
        </Text>
        <Text style={[
          GlobalStyles.bodyMedium,
          { color: Colors.pureWhite, textAlign: 'center' }
        ]}>
          Activa todas las medidas de seguridad inmediatamente
        </Text>
      </TouchableOpacity>

      {/* Configuración de seguridad */}
      <Text style={[
        GlobalStyles.titleMedium,
        isSafeMode && GlobalStyles.safeText,
        GlobalStyles.mb16
      ]}>
        Configuración de Seguridad
      </Text>
      
      <View style={[
        GlobalStyles.card,
        isSafeMode && GlobalStyles.safeCard,
        GlobalStyles.mb24
      ]}>
        {Object.entries(securitySettings).map(([key, value]) => (
          <View
            key={key}
            style={[
              GlobalStyles.rowBetween,
              {
                paddingVertical: 16,
                borderBottomWidth: 1,
                borderBottomColor: isSafeMode ? Colors.safeBorder : Colors.border,
              }
            ]}
          >
            <View style={{ flex: 1 }}>
              <Text style={[
                GlobalStyles.titleSmall,
                isSafeMode && GlobalStyles.safeText,
                GlobalStyles.mb4
              ]}>
                {key === 'autoDestroyHistory' && 'Auto-destruir historial'}
                {key === 'encryptMessages' && 'Encriptar mensajes (E2EE)'}
                {key === 'hideAppIcon' && 'Ocultar icono de app'}
                {key === 'fakeCalculator' && 'Modo calculadora'}
                {key === 'emergencyContacts' && 'Contactos de emergencia'}
                {key === 'locationSharing' && 'Compartir ubicación'}
              </Text>
              <Text style={[
                GlobalStyles.bodySmall,
                isSafeMode && GlobalStyles.safeText
              ]}>
                {key === 'autoDestroyHistory' && 'Borra el historial automáticamente'}
                {key === 'encryptMessages' && 'Mensajes encriptados de extremo a extremo'}
                {key === 'hideAppIcon' && 'Oculta la app en el menú principal'}
                {key === 'fakeCalculator' && 'Muestra una calculadora como camuflaje'}
                {key === 'emergencyContacts' && 'Acceso rápido a contactos de ayuda'}
                {key === 'locationSharing' && 'Comparte ubicación con contactos de confianza'}
              </Text>
            </View>
            
            <Switch
              value={value}
              onValueChange={() => toggleSetting(key as keyof typeof securitySettings)}
              trackColor={{ false: Colors.border, true: Colors.primaryPurple }}
              thumbColor={Colors.pureWhite}
              disabled={isSafeMode && ['autoDestroyHistory', 'encryptMessages'].includes(key)}
            />
          </View>
        ))}
      </View>

      {/* Contactos de emergencia */}
      <Text style={[
        GlobalStyles.titleMedium,
        isSafeMode && GlobalStyles.safeText,
        GlobalStyles.mb16
      ]}>
        Contactos de Emergencia
      </Text>
      
      <View style={[
        GlobalStyles.card,
        isSafeMode && GlobalStyles.safeCard,
        GlobalStyles.mb24
      ]}>
        {emergencyContacts.map((contact) => (
          <TouchableOpacity
            key={contact.id}
            style={[
              GlobalStyles.rowBetween,
              {
                paddingVertical: 16,
                borderBottomWidth: 1,
                borderBottomColor: isSafeMode ? Colors.safeBorder : Colors.border,
              }
            ]}
            onPress={() => handleEmergencyCall(contact)}
          >
            <View style={[GlobalStyles.row]}>
              <View style={{
                width: 40,
                height: 40,
                backgroundColor: contact.type === 'violencia' ? `${Colors.danger}20` :
                                contact.type === 'legal' ? `${Colors.info}20` :
                                contact.type === 'salud' ? `${Colors.success}20` :
                                `${Colors.primaryPurple}20`,
                borderRadius: 20,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
              }}>
                <Ionicons 
                  name={contact.type === 'violencia' ? 'warning' :
                        contact.type === 'legal' ? 'scale' :
                        contact.type === 'salud' ? 'medkit' :
                        'person'}
                  size={20}
                  color={contact.type === 'violencia' ? Colors.danger :
                         contact.type === 'legal' ? Colors.info :
                         contact.type === 'salud' ? Colors.success :
                         Colors.primaryPurple}
                />
              </View>
              
              <View>
                <Text style={[
                  GlobalStyles.titleSmall,
                  isSafeMode && GlobalStyles.safeText
                ]}>
                  {contact.name}
                </Text>
                <Text style={[
                  GlobalStyles.bodySmall,
                  isSafeMode && GlobalStyles.safeText
                ]}>
                  {contact.number}
                </Text>
              </View>
            </View>
            
            <Ionicons name="call" size={24} color={Colors.primaryPurple} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Rutas seguras */}
      <Text style={[
        GlobalStyles.titleMedium,
        isSafeMode && GlobalStyles.safeText,
        GlobalStyles.mb16
      ]}>
        Rutas Seguras Cercanas
      </Text>
      
      <View style={[
        GlobalStyles.card,
        isSafeMode && GlobalStyles.safeCard,
        GlobalStyles.mb40
      ]}>
        {safeRoutes.map((route) => (
          <View
            key={route.id}
            style={[
              GlobalStyles.rowBetween,
              {
                paddingVertical: 16,
                borderBottomWidth: 1,
                borderBottomColor: isSafeMode ? Colors.safeBorder : Colors.border,
              }
            ]}
          >
            <View>
              <Text style={[
                GlobalStyles.titleSmall,
                isSafeMode && GlobalStyles.safeText
              ]}>
                {route.name}
              </Text>
              <Text style={[
                GlobalStyles.bodySmall,
                isSafeMode && GlobalStyles.safeText
              ]}>
                {route.distance} • {route.status}
              </Text>
            </View>
            
            <View style={{
              paddingHorizontal: 8,
              paddingVertical: 4,
              backgroundColor: route.status === 'abierto' || route.status === '24/7' || route.status === 'disponible'
                ? `${Colors.success}20`
                : `${Colors.warning}20`,
              borderRadius: 4,
            }}>
              <Text style={[
                GlobalStyles.bodySmall,
                { 
                  color: route.status === 'abierto' || route.status === '24/7' || route.status === 'disponible'
                    ? Colors.success
                    : Colors.warning
                }
              ]}>
                {route.status.toUpperCase()}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Información de seguridad */}
      <View style={[
        GlobalStyles.card,
        isSafeMode && GlobalStyles.safeCard,
        { backgroundColor: `${Colors.info}10` }
      ]}>
        <View style={[GlobalStyles.row, GlobalStyles.mb12]}>
          <Ionicons name="shield-checkmark" size={24} color={Colors.info} />
          <Text style={[
            GlobalStyles.titleSmall,
            isSafeMode && GlobalStyles.safeText,
            { marginLeft: 8 }
          ]}>
            Arquitectura Offline-First
          </Text>
        </View>
        
        <Text style={[
          GlobalStyles.bodySmall,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mb8
        ]}>
          • 100% funcional sin conexión a internet
        </Text>
        <Text style={[
          GlobalStyles.bodySmall,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mb8
        ]}>
          • Triaje y agentes IA funcionan localmente
        </Text>
        <Text style={[
          GlobalStyles.bodySmall,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mb8
        ]}>
          • SMS Zero-Knowledge cuando hay señal
        </Text>
        <Text style={[
          GlobalStyles.bodySmall,
          isSafeMode && GlobalStyles.safeText
        ]}>
          • Encriptación E2EE en todos los foros
        </Text>
      </View>
    </ScrollView>
  );
}