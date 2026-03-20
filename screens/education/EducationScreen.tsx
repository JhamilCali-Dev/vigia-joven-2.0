import React, { useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeModeContext } from '../../App';
import { Colors } from '../../constants/colors';
import { GlobalStyles } from '../../styles/global';
import { Ionicons } from '@expo/vector-icons';

export default function EducationScreen() {
  const { isSafeMode } = useContext(SafeModeContext);

  // Módulos educativos
  const modules = [
    {
      id: 1,
      title: 'Derechos Sexuales y Reproductivos',
      description: 'Conoce tus derechos fundamentales en salud sexual y reproductiva',
      duration: '30 min',
      tokens: 100,
      completed: true,
      color: Colors.primaryPurple,
    },
    {
      id: 2,
      title: 'Consentimiento Libre y Voluntario',
      description: 'Aprende sobre consentimiento como acuerdo revocable',
      duration: '25 min',
      tokens: 80,
      completed: true,
      color: Colors.lightViolet,
    },
    {
      id: 3,
      title: 'Prevención de Violencia de Género',
      description: 'Identifica y previene situaciones de violencia',
      duration: '40 min',
      tokens: 120,
      completed: false,
      color: Colors.amberYellow,
    },
    {
      id: 4,
      title: 'Anticoncepción y Salud Sexual',
      description: 'Métodos anticonceptivos y cuidado de la salud sexual',
      duration: '35 min',
      tokens: 110,
      completed: false,
      color: Colors.info,
    },
    {
      id: 5,
      title: 'Protocolos de Denuncia',
      description: 'Rutas legales y apoyo institucional',
      duration: '45 min',
      tokens: 150,
      completed: false,
      color: Colors.danger,
    },
    {
      id: 6,
      title: 'Autoestima y Empoderamiento',
      description: 'Desarrollo personal y toma de decisiones',
      duration: '30 min',
      tokens: 100,
      completed: false,
      color: Colors.success,
    },
  ];

  // Videos creados por usuarias
  const userVideos = [
    {
      id: 1,
      title: 'Mi experiencia con los DSDR',
      user: 'María G.',
      likes: 245,
      tokensEarned: 50,
    },
    {
      id: 2,
      title: '¿Qué es el consentimiento?',
      user: 'Ana L.',
      likes: 189,
      tokensEarned: 40,
    },
    {
      id: 3,
      title: 'Rutas de denuncia en Bolivia',
      user: 'Carla M.',
      likes: 312,
      tokensEarned: 60,
    },
  ];

  const renderModuleItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[
        GlobalStyles.card,
        isSafeMode && GlobalStyles.safeCard,
        GlobalStyles.mb12,
        { borderLeftWidth: 4, borderLeftColor: item.color }
      ]}
    >
      <View style={[GlobalStyles.rowBetween, GlobalStyles.mb8]}>
        <Text style={[
          GlobalStyles.titleSmall,
          isSafeMode && GlobalStyles.safeText
        ]}>
          {item.title}
        </Text>
        {item.completed && (
          <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
        )}
      </View>
      
      <Text style={[
        GlobalStyles.bodyMedium,
        isSafeMode && GlobalStyles.safeText,
        GlobalStyles.mb12
      ]}>
        {item.description}
      </Text>
      
      <View style={[GlobalStyles.rowBetween]}>
        <View style={[GlobalStyles.row]}>
          <Ionicons name="time-outline" size={16} color={isSafeMode ? Colors.safeText : Colors.textLight} />
          <Text style={[
            GlobalStyles.bodySmall,
            isSafeMode && GlobalStyles.safeText,
            { marginLeft: 4 }
          ]}>
            {item.duration}
          </Text>
        </View>
        
        <View style={[GlobalStyles.row]}>
          <Ionicons name="cash-outline" size={16} color={Colors.amberYellow} />
          <Text style={[
            GlobalStyles.bodySmall,
            { color: Colors.amberYellow, marginLeft: 4, fontWeight: '600' }
          ]}>
            {item.tokens} tokens
          </Text>
        </View>
        
        <TouchableOpacity
          style={{
            backgroundColor: item.completed ? Colors.success : Colors.primaryPurple,
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 8,
          }}
        >
          <Text style={[GlobalStyles.bodySmall, { color: Colors.pureWhite }]}>
            {item.completed ? 'VER DE NUEVO' : 'COMENZAR'}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderVideoItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[
        GlobalStyles.card,
        isSafeMode && GlobalStyles.safeCard,
        GlobalStyles.mb12
      ]}
    >
      <View style={[GlobalStyles.row, GlobalStyles.mb8]}>
        <View style={{
          width: 60,
          height: 60,
          backgroundColor: Colors.lightViolet,
          borderRadius: 8,
          marginRight: 12,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Ionicons name="videocam" size={32} color={Colors.pureWhite} />
        </View>
        
        <View style={{ flex: 1 }}>
          <Text style={[
            GlobalStyles.titleSmall,
            isSafeMode && GlobalStyles.safeText
          ]}>
            {item.title}
          </Text>
          <Text style={[
            GlobalStyles.bodySmall,
            isSafeMode && GlobalStyles.safeText
          ]}>
            Por: {item.user}
          </Text>
        </View>
      </View>
      
      <View style={[GlobalStyles.rowBetween]}>
        <View style={[GlobalStyles.row]}>
          <Ionicons name="heart" size={16} color={Colors.danger} />
          <Text style={[
            GlobalStyles.bodySmall,
            isSafeMode && GlobalStyles.safeText,
            { marginLeft: 4 }
          ]}>
            {item.likes} likes
          </Text>
        </View>
        
        <View style={[GlobalStyles.row]}>
          <Ionicons name="cash" size={16} color={Colors.amberYellow} />
          <Text style={[
            GlobalStyles.bodySmall,
            { color: Colors.amberYellow, marginLeft: 4, fontWeight: '600' }
          ]}>
            {item.tokensEarned} tokens ganados
          </Text>
        </View>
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
          Learn-to-Earn
        </Text>
        <Text style={[
          GlobalStyles.bodyMedium,
          isSafeMode && GlobalStyles.safeText
        ]}>
          Aprende sobre DSDR y gana tokens por tu conocimiento
        </Text>
      </View>

      {/* Estadísticas de aprendizaje */}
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
          Tu Progreso Educativo
        </Text>
        
        <View style={[GlobalStyles.rowBetween, GlobalStyles.mb16]}>
          <View style={[GlobalStyles.columnCenter, { flex: 1 }]}>
            <Text style={[
              GlobalStyles.titleSmall,
              isSafeMode && GlobalStyles.safeText
            ]}>
              2/6
            </Text>
            <Text style={[
              GlobalStyles.bodySmall,
              isSafeMode && GlobalStyles.safeText
            ]}>
              Módulos Completados
            </Text>
          </View>
          
          <View style={[GlobalStyles.columnCenter, { flex: 1 }]}>
            <Text style={[
              GlobalStyles.titleSmall,
              isSafeMode && GlobalStyles.safeText
            ]}>
              180
            </Text>
            <Text style={[
              GlobalStyles.bodySmall,
              isSafeMode && GlobalStyles.safeText
            ]}>
              Tokens Ganados
            </Text>
          </View>
          
          <View style={[GlobalStyles.columnCenter, { flex: 1 }]}>
            <Text style={[
              GlobalStyles.titleSmall,
              isSafeMode && GlobalStyles.safeText
            ]}>
              1h 25m
            </Text>
            <Text style={[
              GlobalStyles.bodySmall,
              isSafeMode && GlobalStyles.safeText
            ]}>
              Tiempo de Estudio
            </Text>
          </View>
        </View>
      </View>

      {/* Módulos educativos */}
      <Text style={[
        GlobalStyles.titleMedium,
        isSafeMode && GlobalStyles.safeText,
        GlobalStyles.mb16
      ]}>
        Módulos Educativos
      </Text>
      
      <FlatList
        data={modules}
        renderItem={renderModuleItem}
        keyExtractor={(item) => item.id.toString()}
        scrollEnabled={false}
        style={GlobalStyles.mb24}
      />

      {/* Crear video (Share-to-Earn) */}
      <TouchableOpacity
        style={{
          backgroundColor: isSafeMode ? '#1E1E1E' : Colors.pureWhite,
          borderRadius: 16,
          padding: 24,
          marginBottom: 24,
          borderWidth: 2,
          borderColor: Colors.amberYellow,
          borderStyle: 'dashed',
          alignItems: 'center',
        }}
      >
        <View style={{
          width: 80,
          height: 80,
          backgroundColor: `${Colors.amberYellow}20`,
          borderRadius: 40,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 16,
        }}>
          <Ionicons name="add-circle" size={48} color={Colors.amberYellow} />
        </View>
        
        <Text style={[
          GlobalStyles.titleMedium,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mb8
        ]}>
          ¡Crea tu Video!
        </Text>
        
        <Text style={[
          GlobalStyles.bodyMedium,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mb16,
          GlobalStyles.textCenter
        ]}>
          Comparte lo aprendido y gana hasta 100 tokens extra
        </Text>
        
        <TouchableOpacity
          style={{
            backgroundColor: Colors.amberYellow,
            paddingHorizontal: 32,
            paddingVertical: 12,
            borderRadius: 8,
          }}
        >
          <Text style={[GlobalStyles.titleSmall, { color: Colors.textPrimary }]}>
            GRABAR VIDEO
          </Text>
        </TouchableOpacity>
      </TouchableOpacity>

      {/* Videos de la comunidad */}
      <Text style={[
        GlobalStyles.titleMedium,
        isSafeMode && GlobalStyles.safeText,
        GlobalStyles.mb16
      ]}>
        Videos de la Comunidad
      </Text>
      
      <FlatList
        data={userVideos}
        renderItem={renderVideoItem}
        keyExtractor={(item) => item.id.toString()}
        scrollEnabled={false}
        style={GlobalStyles.mb40}
      />
    </ScrollView>
  );
}