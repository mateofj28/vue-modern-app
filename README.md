# Vue 3 Modern App 🚀

Un proyecto Vue 3 moderno con las mejores herramientas del ecosistema para desarrollo web.

## 🛠️ Stack Tecnológico

- **Vue 3** - Framework progresivo con Composition API
- **TypeScript** - Tipado estático para mayor seguridad
- **Vite** - Build tool rápido y moderno
- **Pinia** - Store intuitivo para manejo de estado
- **Vue Router** - Routing oficial para Vue.js
- **Tailwind CSS** - Framework CSS utility-first
- **Vitest** - Framework de testing rápido
- **ESLint + Oxlint** - Linting de código
- **Prettier** - Formateo automático de código

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 20.19.0+ o 22.12.0+
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd vue-modern-app

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## 📜 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo con HMR |
| `npm run build` | Construye la aplicación para producción |
| `npm run preview` | Previsualiza el build de producción |
| `npm run test` | Ejecuta los tests una vez |
| `npm run test:watch` | Ejecuta los tests en modo watch |
| `npm run test:ui` | Abre la interfaz web de Vitest |
| `npm run lint` | Ejecuta ESLint y Oxlint |
| `npm run format` | Formatea el código con Prettier |
| `npm run format:check` | Verifica el formateo del código |
| `npm run type-check` | Verifica los tipos de TypeScript |

## 🏗️ Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── __tests__/      # Tests de componentes
│   ├── WelcomeCard.vue # Componente de ejemplo
│   ├── ChatApp.vue     # Componente principal del chat
│   ├── EmojiPicker.vue # Selector de emojis
│   ├── FileUpload.vue  # Subida de archivos
│   └── MessageSearch.vue # Búsqueda de mensajes
├── stores/             # Stores de Pinia
│   ├── __tests__/      # Tests de stores
│   ├── counter.ts      # Store contador
│   ├── user.ts         # Store de usuarios
│   └── chat.ts         # Store del chat
├── views/              # Vistas/páginas
│   ├── HomeView.vue    # Página principal
│   ├── AboutView.vue   # Página acerca de
│   └── ChatView.vue    # Vista del chat
├── router/             # Configuración de rutas
│   └── index.ts        # Router principal
├── style.css           # Estilos globales con Tailwind
└── main.ts             # Punto de entrada
```

## ✨ Características

- ✅ **Hot Module Replacement (HMR)** - Recarga rápida durante desarrollo
- ✅ **TypeScript** - Tipado estático completo
- ✅ **Composition API** - API moderna de Vue 3
- ✅ **Gestión de Estado** - Pinia para estado reactivo
- ✅ **Routing** - Vue Router con lazy loading
- ✅ **Estilos Modernos** - Tailwind CSS con utilidades
- ✅ **Testing** - Vitest con Vue Test Utils
- ✅ **Linting** - ESLint + Oxlint para código limpio
- ✅ **Formateo** - Prettier para consistencia
- ✅ **Build Optimizado** - Vite para builds rápidos
- ✅ **Vue DevTools** - Soporte completo para debugging
- ✅ **Chat en Tiempo Real** - Sistema de chat completo con múltiples salas

## 🧪 Testing

El proyecto incluye tests unitarios con Vitest y Vue Test Utils:

```bash
# Ejecutar tests una vez
npm run test

# Ejecutar tests en modo watch
npm run test:watch

# Abrir interfaz web de Vitest
npm run test:ui
```

## 🎨 Estilos

Utiliza Tailwind CSS para estilos utility-first. Los estilos personalizados se encuentran en `src/style.css`.

### Clases de Botones Personalizadas

- `.btn-primary` - Botón principal azul
- `.btn-secondary` - Botón secundario gris

## 📦 Build y Deploy

```bash
# Build para producción
npm run build

# Previsualizar build
npm run preview
```

Los archivos de build se generan en la carpeta `dist/`.

## 💬 Sistema de Chat

El proyecto incluye un sistema de chat completo con las siguientes características:

### Funcionalidades del Chat
- **Múltiples salas de chat** - Cambia entre diferentes conversaciones
- **Mensajes en tiempo real** - Interfaz reactiva con Pinia
- **Bot automático** - Respuestas inteligentes simuladas
- **Indicador de escritura** - Muestra cuando alguien está escribiendo
- **Usuarios en línea** - Lista de usuarios activos
- **Mensajes no leídos** - Contador de mensajes pendientes
- **Eliminar mensajes** - Gestión de conversaciones
- **Timestamps** - Marca de tiempo en cada mensaje
- **Emojis y reacciones** - Selector de emojis y reacciones a mensajes
- **Compartir archivos** - Subida de archivos e imágenes con preview
- **Búsqueda de mensajes** - Buscar en el historial de conversaciones
- **Arrastrar y soltar** - Arrastra archivos directamente al chat
- **Vista previa de imágenes** - Click para ver imágenes en tamaño completo
- **Responsive** - Funciona perfectamente en móvil y desktop

### Cómo usar el Chat
1. Ve a `/chat` o haz clic en "💬 Chat" en la navegación
2. Selecciona una sala de chat en la barra lateral
3. Escribe tu mensaje y presiona Enter o "Enviar"
4. **Emojis**: Haz clic en 😊 para agregar emojis a tus mensajes
5. **Archivos**: Haz clic en 📎 para adjuntar archivos o arrastra archivos al chat
6. **Búsqueda**: Usa 🔍 para buscar mensajes anteriores
7. **Reacciones**: Haz clic en 😊 junto a cualquier mensaje para reaccionar
8. El bot responderá automáticamente después de unos segundos
9. Usa los botones para limpiar el chat o eliminar mensajes específicos

### Stores del Chat
- **`useChatStore`** - Gestiona mensajes, salas y estado del chat
- **Tests incluidos** - Cobertura completa con Vitest

## 🔧 Configuración

### Vite
Configuración en `vite.config.ts` con alias `@` para `src/`.

### TypeScript
Configuración modular con `tsconfig.json`, `tsconfig.app.json` y `tsconfig.node.json`.

### ESLint
Configuración moderna con soporte para Vue 3 y TypeScript en `eslint.config.ts`.

### Tailwind CSS
Configuración en `tailwind.config.js` con colores personalizados y plugins.

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

Desarrollado con ❤️ usando Vue 3 y las mejores herramientas del ecosistema.