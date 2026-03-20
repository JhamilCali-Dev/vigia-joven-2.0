# VIGÍA JOVEN 2.0 - Aplicación Expo

Ecosistema de Educación Web3, Agentes IA Especializados y Protección Offline-First en DSDR (Derechos Sexuales y Reproductivos).

## 🎯 Características Principales

### 1. **Educación Learn-to-Earn**
- Módulos educativos interactivos sobre DSDR
- Sistema de recompensas con tokens por aprendizaje
- Modo "Influyente" para crear y compartir videos educativos

### 2. **Billetera Web3 Integrada**
- Wallet Web3 invisible (Reown AppKit)
- Tokenomics con tokens VIGÍA
- Canje por vales (megas, material escolar) o dinero en efectivo

### 3. **Agentes IA Especializados**
- Agente Psicólog@: Protocolo de 72 horas
- Agente Abogad@: SCP 0206/2014 y Ley 348
- Agente Amig@: Lenguaje juvenil sin juicios

### 4. **Arquitectura Dual de Seguridad**
- Modo Público: Educación y recompensas
- Modo Incógnito (Safe Tech): Botón de pánico, historial auto-destruible
- Funcionalidad 100% offline

## 🎨 Paleta de Colores

| Color | Hexadecimal | Uso |
|-------|-------------|-----|
| Púrpura Vibrante | `#7A37A5` | Fondo principal y elementos de marca |
| Violeta Claro | `#A182D2` | Botones de navegación y degradados |
| Amarillo Ámbar | `#FFB800` | Recuadros de énfasis |
| Blanco Puro | `#FFFFFF` | Textos principales y fondo |

## 🏗️ Estructura del Proyecto

```
vigia-gg/
├── App.tsx                    # Punto de entrada principal
├── navigation/
│   └── MainNavigator.tsx      # Navegación principal (5 pestañas)
├── screens/
│   ├── main/                  # Pantalla de inicio
│   ├── education/             # Learn-to-Earn
│   ├── wallet/                # Billetera Web3
│   ├── agents/                # Agentes IA
│   └── security/              # Modo Seguro
├── components/
│   ├── common/                # Componentes reutilizables
│   ├── education/             # Componentes educativos
│   ├── web3/                  # Componentes Web3
│   ├── security/              # Componentes de seguridad
│   └── agents/                # Componentes de agentes IA
├── constants/
│   └── colors.ts              # Paleta de colores
├── styles/
│   └── global.ts              # Estilos globales
├── hooks/                     # Custom hooks
├── utils/                     # Utilidades
├── assets/                    # Recursos estáticos
└── package.json               # Dependencias
```

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js 18+ 
- Expo CLI (`npm install -g expo-cli`)
- Dispositivo físico o emulador

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone <repo-url>
cd vigia-gg
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en desarrollo**
```bash
# iOS
npx expo start --ios

# Android
npx expo start --android

# Web
npx expo start --web
```

4. **Construir para producción**
```bash
# iOS
eas build --platform ios

# Android
eas build --platform android
```

## 📱 Navegación

La aplicación utiliza React Navigation con 5 pestañas principales:

1. **Inicio** - Dashboard con progreso y acciones rápidas
2. **Educación** - Módulos Learn-to-Earn y videos
3. **Billetera** - Gestión de tokens y canje
4. **Agentes** - Chat con agentes IA especializados
5. **Seguridad** - Modo seguro y configuraciones

## 🔧 Configuración de Desarrollo

### Variables de Entorno
Crear archivo `.env` en la raíz:
```
EXPO_PUBLIC_API_URL=your_api_url
EXPO_PUBLIC_WEB3_PROVIDER=your_web3_provider
```

### Estructura de Componentes
- Cada componente debe estar en su propio archivo
- Usar TypeScript para tipado
- Seguir la paleta de colores definida
- Mantener consistencia en estilos

## 🛡️ Características de Seguridad

### Offline-First
- Todos los agentes IA funcionan localmente
- Triaje disponible sin conexión
- SMS Zero-Knowledge cuando hay señal

### Encriptación
- Mensajes E2EE en foros
- Historial auto-destruible
- Camuflaje de aplicación

### Protección Legal
- Agentes entrenados con protocolos bolivianos
- Guía hacia instancias oficiales (FELCV, SLIM, Fiscalía)
- Información sobre SCP 0206/2014 y Ley 348

## 📊 Métricas de Impacto

La aplicación mide:
- Tasa de retención (MAU/DAU)
- Tokens ganados y canjeados
- Módulos completados
- Derivaciones exitosas a servicios de salud
- Conversión de embajadoras (Share-to-Earn)

## 🤝 Contribución

1. Fork el repositorio
2. Crear rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 🙏 Agradecimientos

- Ipas Bolivia por los protocolos clínicos
- Comunidad Web3 por herramientas de desarrollo
- Promotores juveniles por su feedback constante

---

**VIGÍA JOVEN 2.0: Educación que empodera, tecnología que protege y conocimiento que recompensa.**