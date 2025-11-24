# 🏋️ CopilotKit Entrenamientos

Aplicación de registro de entrenamientos con **Generative UI** usando CopilotKit, Next.js y React.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![CopilotKit](https://img.shields.io/badge/CopilotKit-Latest-purple)
![Recharts](https://img.shields.io/badge/Recharts-2.x-green)

## 🎯 Características

### ✨ Generative UI Completa

Esta aplicación implementa las capacidades completas de **Generative UI** de CopilotKit:

- **📊 Análisis en Tiempo Real**: Visualización del progreso del agente con pasos y barra de progreso
- **📈 Dashboard Dinámico**: Widgets adaptativos que se generan automáticamente
- **📉 Gráficos Flexibles**: Barras, líneas, circular y área con Recharts
- **🎨 Temas Dinámicos**: 4 temas de colores que el AI puede cambiar
- **🤖 Gestión por IA**: Crear, editar y eliminar entrenamientos mediante lenguaje natural

### 🧩 Componentes Principales

#### WorkoutAnalyzer
Componente que visualiza el análisis del agente en tiempo real:
- Barra de progreso animada
- Pasos del análisis visibles
- Métricas calculadas
- Patrones detectados
- Recomendaciones personalizadas

#### DynamicDashboard
Dashboard adaptativo con 4 widgets:
- **Resumen General**: Métricas principales
- **Entrenamientos Recientes**: Últimos 5 entrenamientos
- **Tendencias**: Comparación semanal
- **Objetivos**: Progreso hacia metas

#### DynamicWorkoutChart
Gráficos dinámicos con múltiples tipos:
- Barras, Líneas, Circular, Área
- Agrupación flexible (día, semana, mes, tipo)
- Métricas configurables (cantidad, duración)
- Colores personalizables

## 🚀 Instalación

### Prerrequisitos

- Node.js 18+ 
- npm o yarn
- Cuenta de CopilotKit (para API key)

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/AlejandroHBerzosa/copilotkit-entrenamientos.git
   cd copilotkit-entrenamientos
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar CopilotKit**
   
   Edita `app/layout.tsx` y reemplaza la API key:
   ```typescript
   publicApiKey="tu-api-key-aqui"
   ```

4. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 💡 Uso

### Comandos de Ejemplo

#### Gestión de Entrenamientos
```
"Crea un entrenamiento de cardio para mañana a las 7am de 45 minutos"
"Edita el entrenamiento de yoga y cambia la duración a 60 minutos"
"Elimina el entrenamiento de natación"
```

#### Análisis y Visualización
```
"Analiza mis entrenamientos y dame recomendaciones"
"Muéstrame un dashboard con todas las métricas"
"Muestra un gráfico circular de entrenamientos por tipo"
```

#### Modificación de UI
```
"Cambia el tema a oscuro"
"Muestra un gráfico de líneas de duración por semana"
"Cambia los colores del gráfico a azul y verde"
```

## 🏗️ Arquitectura

### Stack Tecnológico

- **Framework**: Next.js 16 con App Router
- **Lenguaje**: TypeScript
- **UI**: React + Tailwind CSS
- **IA**: CopilotKit
- **Gráficos**: Recharts
- **Estilos**: Tailwind CSS

### Estructura del Proyecto

```
copilotkit-entrenamientos/
├── app/
│   ├── components/
│   │   ├── DynamicDashboard.tsx      # Dashboard adaptativo
│   │   ├── DynamicWorkoutChart.tsx   # Gráficos con Recharts
│   │   └── WorkoutAnalyzer.tsx       # Análisis en tiempo real
│   ├── layout.tsx                     # Layout con CopilotKit
│   ├── page.tsx                       # Página principal
│   └── globals.css                    # Estilos globales
├── public/                            # Recursos estáticos
├── package.json                       # Dependencias
└── README.md                          # Este archivo
```

### Acciones de CopilotKit

| Acción | Descripción | Parámetros |
|--------|-------------|------------|
| `crearEntrenamiento` | Crea un nuevo entrenamiento | nombre, diaHora, descripcion, duracion |
| `editarEntrenamiento` | Edita un entrenamiento existente | id, nombre, diaHora, descripcion, duracion |
| `eliminarEntrenamiento` | Elimina un entrenamiento | id |
| `analyzeWorkouts` | Analiza entrenamientos y genera insights | - |
| `toggleDashboard` | Muestra/oculta el dashboard | show |
| `modifyChart` | Modifica configuración del gráfico | type, groupBy, dataKey, colors |
| `changeTheme` | Cambia el tema de colores | theme |

## 🎨 Temas Disponibles

- **Purple** (Morado) - Tema predeterminado
- **Blue** (Azul)
- **Green** (Verde)
- **Dark** (Oscuro)

## 📊 Tipos de Gráficos

- **Bar** (Barras) - Visualización por columnas
- **Line** (Líneas) - Tendencias temporales
- **Pie** (Circular) - Distribución porcentual
- **Area** (Área) - Evolución con relleno

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

**Alejandro H. Berzosa**
- GitHub: [@AlejandroHBerzosa](https://github.com/AlejandroHBerzosa)

## 🙏 Agradecimientos

- [CopilotKit](https://www.copilotkit.ai/) - Framework de Generative UI
- [Next.js](https://nextjs.org/) - Framework de React
- [Recharts](https://recharts.org/) - Biblioteca de gráficos
- [Tailwind CSS](https://tailwindcss.com/) - Framework de CSS

## 📸 Capturas de Pantalla

### Análisis en Tiempo Real
El componente WorkoutAnalyzer muestra el progreso del análisis con pasos visuales y resultados detallados.

### Dashboard Dinámico
Dashboard adaptativo con widgets de resumen, entrenamientos recientes, tendencias y objetivos.

### Gráficos Flexibles
Múltiples tipos de gráficos (barras, líneas, circular, área) con configuración dinámica.

---

⭐ Si este proyecto te resultó útil, considera darle una estrella en GitHub!
