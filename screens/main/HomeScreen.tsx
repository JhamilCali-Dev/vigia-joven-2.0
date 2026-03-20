import React, { useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeModeContext } from '../../App';
import { Colors } from '../../constants/colors';
import { GlobalStyles } from '../../styles/global';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const { isSafeMode, toggleSafeMode } = useContext(SafeModeContext);

  // Datos de ejemplo para la pantalla de inicio
  const userStats = {
    tokens: 1250,
    level: 3,
    modulesCompleted: 5,
    videosCreated: 2,
  };

  const quickActions = [
    { id: 1, title: 'Aprender', icon: 'school', color: Colors.primaryPurple, screen: 'Education' },
    { id: 2, title: 'Ganar Tokens', icon: 'cash', color: Colors.amberYellow, screen: 'Wallet' },
    { id: 3, title: 'Hablar con Agente', icon: 'chatbubbles', color: Colors.lightViolet, screen: 'Agents' },
    { id: 4, title: 'Crear Video', icon: 'videocam', color: Colors.info, screen: 'Education' },
  ];

  const recentModules = [
    { id: 1, title: 'Derechos Sexuales', progress: 80, color: Colors.primaryPurple },
    { id: 2, title: 'Consentimiento', progress: 60, color: Colors.lightViolet },
    { id: 3, title: 'Prevención de Violencia', progress: 40, color: Colors.amberYellow },
  ];

  return (
    <ScrollView 
      style={isSafeMode ? GlobalStyles.safeContainer : GlobalStyles.container}
      contentContainerStyle={GlobalStyles.contentContainer}
    >
      {/* Header con modo seguro */}
      <View style={[GlobalStyles.rowBetween, GlobalStyles.mb24]}>
        <View>
          <Text style={[
            GlobalStyles.titleLarge,
            isSafeMode && GlobalStyles.safeText
          ]}>
            ¡Hola, Joven Vigía!
          </Text>
          <Text style={[
            GlobalStyles.bodyMedium,
            isSafeMode && GlobalStyles.safeText
          ]}>
            Educación que empodera, tecnología que protege
          </Text>
        </View>
        
        <TouchableOpacity 
          onPress={toggleSafeMode}
          style={{
            backgroundColor: isSafeMode ? Colors.danger : Colors.success,
            padding: 12,
            borderRadius: 12,
          }}
        >
          <Ionicons 
            name={isSafeMode ? 'shield' : 'shield-checkmark'} 
            size={24} 
            color={Colors.pureWhite} 
          />
        </TouchableOpacity>
      </View>

      {/* Estadísticas del usuario */}
      <View style={[
        GlobalStyles.card,
        isSafeMode && GlobalStyles.safeCard,
        GlobalStyles.mb24
      ]}>
        <Text style={[
          GlobalStyles.titleMedium,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mb16
        ]}>
          Tu Progreso
        </Text>
        
        <View style={[GlobalStyles.rowBetween, GlobalStyles.mb16]}>
          <View style={[GlobalStyles.columnCenter, { flex: 1 }]}>
            <Text style={[
              GlobalStyles.titleSmall,
              isSafeMode && GlobalStyles.safeText
            ]}>
              {userStats.tokens}
            </Text>
            <Text style={[
              GlobalStyles.bodySmall,
              isSafeMode && GlobalStyles.safeText
            ]}>
              Tokens
            </Text>
          </View>
          
          <View style={[GlobalStyles.columnCenter, { flex: 1 }]}>
            <Text style={[
              GlobalStyles.titleSmall,
              isSafeMode && GlobalStyles.safeText
            ]}>
              Nivel {userStats.level}
            </Text>
            <Text style={[
              GlobalStyles.bodySmall,
              isSafeMode && GlobalStyles.safeText
            ]}>
              Experiencia
            </Text>
          </View>
          
          <View style={[GlobalStyles.columnCenter, { flex: 1 }]}>
            <Text style={[
              GlobalStyles.titleSmall,
              isSafeMode && GlobalStyles.safeText
            ]}>
              {userStats.modulesCompleted}
            </Text>
            <Text style={[
              GlobalStyles.bodySmall,
              isSafeMode && GlobalStyles.safeText
            ]}>
              Módulos
            </Text>
          </View>
        </View>
        
        <View style={{
          height: 8,
          backgroundColor: isSafeMode ? Colors.safeBorder : Colors.border,
          borderRadius: 4,
          overflow: 'hidden',
        }}>
          <View style={{
            width: '75%',
            height: '100%',
            backgroundColor: Colors.amberYellow,
            borderRadius: 4,
          }} />
        </View>
        <Text style={[
          GlobalStyles.bodySmall,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mt8
        ]}>
          75% hacia el siguiente nivel
        </Text>
      </View>

      {/* Acciones rápidas */}
      <Text style={[
        GlobalStyles.titleMedium,
        isSafeMode && GlobalStyles.safeText,
        GlobalStyles.mb16
      ]}>
        Acciones Rápidas
      </Text>
      
      <View style={[GlobalStyles.rowBetween, GlobalStyles.mb24, { flexWrap: 'wrap' }]}>
        {quickActions.map((action) => (
          <TouchableOpacity
            key={action.id}
            style={[
              {
                width: '48%',
                backgroundColor: isSafeMode ? '#1E1E1E' : Colors.pureWhite,
                borderRadius: 16,
                padding: 20,
                marginBottom: 16,
                alignItems: 'center',
                borderWidth: 1,
                borderColor: isSafeMode ? Colors.safeBorder : Colors.border,
              }
            ]}
          >
            <View style={{
              backgroundColor: `${action.color}20`,
              padding: 12,
              borderRadius: 12,
              marginBottom: 12,
            }}>
              <Ionicons name={action.icon as any} size={32} color={action.color} />
            </View>
            <Text style={[
              GlobalStyles.titleSmall,
              { color: isSafeMode ? Colors.safeText : Colors.textPrimary },
              GlobalStyles.textCenter
            ]}>
              {action.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Módulos recientes */}
      <Text style={[
        GlobalStyles.titleMedium,
        isSafeMode && GlobalStyles.safeText,
        GlobalStyles.mb16
      ]}>
        Continúa Aprendiendo
      </Text>
      
      {recentModules.map((module) => (
        <TouchableOpacity
          key={module.id}
          style={[
            GlobalStyles.card,
            isSafeMode && GlobalStyles.safeCard,
            GlobalStyles.mb12
          ]}
        >
          <View style={[GlobalStyles.rowBetween, GlobalStyles.mb8]}>
            <Text style={[
              GlobalStyles.titleSmall,
              isSafeMode && GlobalStyles.safeText
            ]}>
              {module.title}
            </Text>
            <Text style={[
              GlobalStyles.bodyMedium,
              { color: module.color }
            ]}>
              {module.progress}%
            </Text>
          </View>
          
          <View style={{
            height: 6,
            backgroundColor: isSafeMode ? Colors.safeBorder : Colors.border,
            borderRadius: 3,
            overflow: 'hidden',
          }}>
            <View style={{
              width: `${module.progress}%`,
              height: '100%',
              backgroundColor: module.color,
              borderRadius: 3,
            }} />
          </View>
        </TouchableOpacity>
      ))}

      {/* Botón de pánico (solo visible en modo normal) */}
      {!isSafeMode && (
        <TouchableOpacity
          style={{
            backgroundColor: Colors.danger,
            paddingVertical: 20,
            paddingHorizontal: 24,
            borderRadius: 16,
            alignItems: 'center',
            marginTop: 24,
            marginBottom: 40,
          }}
          onPress={() => {
            // Activar modo seguro inmediatamente
            toggleSafeMode();
            // Aquí iría la lógica de emergencia
          }}
        >
          <Ionicons name="alert-circle" size={32} color={Colors.pureWhite} />
          <Text style={[
            GlobalStyles.titleSmall,
            { color: Colors.pureWhite, marginTop: 12 }
          ]}>
            BOTÓN DE PÁNICO
          </Text>
          <Text style={[
            GlobalStyles.bodySmall,
            { color: Colors.pureWhite, marginTop: 4, textAlign: 'center' }
          ]}>
            Activa el modo seguro y contacta ayuda
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}