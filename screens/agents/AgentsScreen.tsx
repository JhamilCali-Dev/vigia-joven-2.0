import React, { useContext, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeModeContext } from '../../App';
import { Colors } from '../../constants/colors';
import { GlobalStyles } from '../../styles/global';
import { Ionicons } from '@expo/vector-icons';

export default function AgentsScreen() {
  const { isSafeMode } = useContext(SafeModeContext);
  const [activeAgent, setActiveAgent] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [conversation, setConversation] = useState<any[]>([]);

  // Agentes IA especializados
  const agents = [
    {
      id: 'psychologist',
      name: 'Psicólog@',
      description: 'Protocolo de 72 horas y primeros auxilios psicológicos',
      color: Colors.primaryPurple,
      icon: 'heart',
      specialty: 'Contención emocional y detección de incidentes recientes',
      protocol: 'Ruta Roja para casos <72 horas',
    },
    {
      id: 'lawyer',
      name: 'Abogad@',
      description: 'SCP 0206/2014 y Ley 348 - Código Penal boliviano',
      color: Colors.info,
      icon: 'scale',
      specialty: 'Asesoría legal sobre ILE y rutas de denuncia',
      protocol: 'Guía segura hacia FELCV, SLIM, Fiscalía',
    },
    {
      id: 'friend',
      name: 'Amig@',
      description: 'Lenguaje juvenil y coloquial sin juicios de valor',
      color: Colors.success,
      icon: 'chatbubbles',
      specialty: 'Dudas sobre menstruación, mitos y consentimiento',
      protocol: 'Respuestas empáticas y libres de estigma',
    },
  ];

  // Mensajes de ejemplo
  const exampleQuestions = [
    { id: 1, text: '¿Qué hago si sufrí violencia hace poco?', agent: 'psychologist' },
    { id: 2, text: '¿Necesito orden judicial para ILE?', agent: 'lawyer' },
    { id: 3, text: '¿Es normal sentir dolor durante la menstruación?', agent: 'friend' },
    { id: 4, text: '¿Dónde puedo denunciar anónimamente?', agent: 'lawyer' },
    { id: 5, text: '¿Cómo supero el miedo después de un incidente?', agent: 'psychologist' },
  ];

  const sendMessage = () => {
    if (!message.trim() || !activeAgent) return;

    const userMessage = {
      id: Date.now(),
      text: message,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // Simular respuesta del agente
    const agentResponses: Record<string, string[]> = {
      psychologist: [
        'Entiendo que estás pasando por un momento difícil. Si el incidente ocurrió hace menos de 72 horas, es crucial que acudas a un centro de salud para profilaxis de ITS y anticoncepción de emergencia.',
        'Tu seguridad es lo primero. ¿Puedes contarme más sobre lo que sucedió para poder orientarte mejor?',
        'Recuerda que no estás sola. Existen protocolos específicos para estos casos y puedo guiarte paso a paso.',
      ],
      lawyer: [
        'Según la Sentencia Constitucional Plurinacional 0206/2014, para acceder a la Interrupción Legal del Embarazo en casos de violación NO necesitas orden judicial, solo la copia de la denuncia y tu consentimiento.',
        'La Ley 348 protege tus derechos. Te recomiendo acudir a la FELCV o SLIM más cercano para formalizar la denuncia.',
        'Tienes derecho a un acompañamiento legal gratuito. ¿En qué ciudad te encuentras para indicarte las instancias oficiales más cercanas?',
      ],
      friend: [
        '¡Hola! Me alegra que preguntes. Es completamente normal sentir molestias durante la menstruación, pero si el dolor es muy intenso, sería bueno consultar con un profesional de salud.',
        'El consentimiento es un acuerdo libre, voluntario y lo más importante: siempre puedes cambiarlo. No hay presión que valga.',
        'Los mitos sobre el embarazo abundan. ¿Hay alguno en específico que te preocupe? Aquí estamos para aclarar dudas sin juzgar.',
      ],
    };

    const agentResponse = {
      id: Date.now() + 1,
      text: agentResponses[activeAgent][Math.floor(Math.random() * agentResponses[activeAgent].length)],
      sender: 'agent',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      agent: activeAgent,
    };

    setConversation([...conversation, userMessage, agentResponse]);
    setMessage('');
  };

  const selectAgent = (agentId: string) => {
    setActiveAgent(agentId);
    setConversation([]);
    
    // Mensaje de bienvenida del agente
    const welcomeMessages: Record<string, string> = {
      psychologist: 'Hola, soy tu agente psicológico. Estoy aquí para escucharte y guiarte con protocolos de 72 horas. ¿En qué puedo ayudarte?',
      lawyer: 'Hola, soy tu agente legal. Conozco la SCP 0206/2014 y la Ley 348. ¿Tienes alguna consulta sobre tus derechos o rutas de denuncia?',
      friend: '¡Hola amiga! Soy tu compañera de confianza. Puedes preguntarme lo que sea sobre salud sexual, sin tabús ni juicios. ¿Cómo estás?',
    };

    const welcomeMessage = {
      id: Date.now(),
      text: welcomeMessages[agentId],
      sender: 'agent',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      agent: agentId,
    };

    setConversation([welcomeMessage]);
  };

  const selectExampleQuestion = (question: any) => {
    setActiveAgent(question.agent);
    setMessage(question.text);
  };

  const renderMessage = (msg: any) => (
    <View
      key={msg.id}
      style={[
        GlobalStyles.mb12,
        {
          alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
          maxWidth: '80%',
        }
      ]}
    >
      <View
        style={{
          backgroundColor: msg.sender === 'user' 
            ? Colors.primaryPurple 
            : agents.find(a => a.id === msg.agent)?.color || Colors.lightViolet,
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderRadius: 16,
          borderBottomRightRadius: msg.sender === 'user' ? 4 : 16,
          borderBottomLeftRadius: msg.sender === 'user' ? 16 : 4,
        }}
      >
        <Text style={[GlobalStyles.bodyMedium, { color: Colors.pureWhite }]}>
          {msg.text}
        </Text>
      </View>
      <Text style={[
        GlobalStyles.bodySmall,
        { 
          color: isSafeMode ? Colors.safeText : Colors.textLight,
          marginTop: 4,
          alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
        }
      ]}>
        {msg.timestamp}
      </Text>
    </View>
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
          Agentes IA Especializados
        </Text>
        <Text style={[
          GlobalStyles.bodyMedium,
          isSafeMode && GlobalStyles.safeText
        ]}>
          Entrenados con protocolos bolivianos para tu protección
        </Text>
      </View>

      {/* Selección de agentes */}
      <Text style={[
        GlobalStyles.titleMedium,
        isSafeMode && GlobalStyles.safeText,
        GlobalStyles.mb16
      ]}>
        Elige un Agente
      </Text>
      
      <View style={[GlobalStyles.rowBetween, { flexWrap: 'wrap', marginBottom: 24 }]}>
        {agents.map((agent) => (
          <TouchableOpacity
            key={agent.id}
            style={[
              GlobalStyles.card,
              isSafeMode && GlobalStyles.safeCard,
              {
                width: '100%',
                marginBottom: 12,
                borderWidth: 2,
                borderColor: activeAgent === agent.id ? agent.color : 'transparent',
              }
            ]}
            onPress={() => selectAgent(agent.id)}
          >
            <View style={[GlobalStyles.row]}>
              <View style={{
                width: 60,
                height: 60,
                backgroundColor: `${agent.color}20`,
                borderRadius: 30,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 16,
              }}>
                <Ionicons name={agent.icon as any} size={32} color={agent.color} />
              </View>
              
              <View style={{ flex: 1 }}>
                <Text style={[
                  GlobalStyles.titleMedium,
                  isSafeMode && GlobalStyles.safeText,
                  GlobalStyles.mb4
                ]}>
                  {agent.name}
                </Text>
                <Text style={[
                  GlobalStyles.bodySmall,
                  isSafeMode && GlobalStyles.safeText,
                  GlobalStyles.mb8
                ]}>
                  {agent.description}
                </Text>
                
                <View style={[GlobalStyles.row, { flexWrap: 'wrap', gap: 8 }]}>
                  <View style={{
                    backgroundColor: `${agent.color}20`,
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 4,
                  }}>
                    <Text style={[GlobalStyles.bodySmall, { color: agent.color }]}>
                      {agent.specialty}
                    </Text>
                  </View>
                  
                  <View style={{
                    backgroundColor: `${Colors.amberYellow}20`,
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 4,
                  }}>
                    <Text style={[GlobalStyles.bodySmall, { color: Colors.amberYellow }]}>
                      {agent.protocol}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Chat con el agente seleccionado */}
      {activeAgent && (
        <>
          <Text style={[
            GlobalStyles.titleMedium,
            isSafeMode && GlobalStyles.safeText,
            GlobalStyles.mb16
          ]}>
            Conversando con {agents.find(a => a.id === activeAgent)?.name}
          </Text>
          
          <View style={[
            GlobalStyles.card,
            isSafeMode && GlobalStyles.safeCard,
            { height: 300, marginBottom: 16 }
          ]}>
            <ScrollView 
              style={{ flex: 1 }}
              contentContainerStyle={{ padding: 16 }}
            >
              {conversation.map(renderMessage)}
            </ScrollView>
          </View>
          
          {/* Input de mensaje */}
          <View style={[GlobalStyles.row, GlobalStyles.mb24]}>
            <TextInput
              style={[
                GlobalStyles.input,
                isSafeMode && GlobalStyles.safeInput,
                { flex: 1, marginRight: 12 }
              ]}
              placeholder="Escribe tu mensaje..."
              placeholderTextColor={isSafeMode ? Colors.textLight : Colors.textSecondary}
              value={message}
              onChangeText={setMessage}
              onSubmitEditing={sendMessage}
            />
            
            <TouchableOpacity
              style={{
                backgroundColor: Colors.primaryPurple,
                width: 50,
                height: 50,
                borderRadius: 25,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={sendMessage}
            >
              <Ionicons name="send" size={24} color={Colors.pureWhite} />
            </TouchableOpacity>
          </View>
        </>
      )}

      {/* Preguntas de ejemplo */}
      {!activeAgent && (
        <>
          <Text style={[
            GlobalStyles.titleMedium,
            isSafeMode && GlobalStyles.safeText,
            GlobalStyles.mb16
          ]}>
            Preguntas Frecuentes
          </Text>
          
          <View style={[
            GlobalStyles.card,
            isSafeMode && GlobalStyles.safeCard,
            GlobalStyles.mb40
          ]}>
            {exampleQuestions.map((question) => (
              <TouchableOpacity
                key={question.id}
                style={[
                  GlobalStyles.rowBetween,
                  {
                    paddingVertical: 12,
                    borderBottomWidth: 1,
                    borderBottomColor: isSafeMode ? Colors.safeBorder : Colors.border,
                  }
                ]}
                onPress={() => selectExampleQuestion(question)}
              >
                <Text style={[
                  GlobalStyles.bodyMedium,
                  isSafeMode && GlobalStyles.safeText,
                  { flex: 1, marginRight: 12 }
                ]}>
                  {question.text}
                </Text>
                
                <View style={{
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  backgroundColor: `${agents.find(a => a.id === question.agent)?.color}20`,
                  borderRadius: 4,
                }}>
                  <Text style={[
                    GlobalStyles.bodySmall,
                    { color: agents.find(a => a.id === question.agent)?.color }
                  ]}>
                    {agents.find(a => a.id === question.agent)?.name}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}

      {/* Información sobre los agentes */}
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
            Sobre Nuestros Agentes IA
          </Text>
        </View>
        
        <Text style={[
          GlobalStyles.bodySmall,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mb8
        ]}>
          • Basados en LLM Llama 3.1 local (funciona offline)
        </Text>
        <Text style={[
          GlobalStyles.bodySmall,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mb8
        ]}>
          • Entrenados con protocolos oficiales bolivianos
        </Text>
        <Text style={[
          GlobalStyles.bodySmall,
          isSafeMode && GlobalStyles.safeText,
          GlobalStyles.mb8
        ]}>
          • Especializados en marco legal (SCP 0206/2014, Ley 348)
        </Text>
        <Text style={[
          GlobalStyles.bodySmall,
          isSafeMode && GlobalStyles.safeText
        ]}>
          • Diseñados para protección victimo-céntrica
        </Text>
      </View>
    </ScrollView>
  );
}