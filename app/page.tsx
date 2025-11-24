"use client";

import { CopilotSidebar } from "@copilotkit/react-ui";
import { useCopilotAction, useCopilotReadable } from "@copilotkit/react-core";
import { useState } from "react";
import DynamicWorkoutChart from "./components/DynamicWorkoutChart";
import WorkoutAnalyzer from "./components/WorkoutAnalyzer";
import DynamicDashboard from "./components/DynamicDashboard";

interface Entrenamiento {
  id: number;
  nombre: string;
  diaHora: string;
  descripcion: string;
  duracion: number;
}

export default function Home() {
  const [entrenamientos, setEntrenamientos] = useState<Entrenamiento[]>([]);
  const [formData, setFormData] = useState({
    nombre: "",
    diaHora: "",
    descripcion: "",
    duracion: "",
  });
  const [editandoId, setEditandoId] = useState<number | null>(null);

  // Estado para UI dinámica (Generative UI)
  const [uiConfig, setUIConfig] = useState({
    showChart: false,
    theme: 'purple' as 'purple' | 'blue' | 'green' | 'dark',
    chartType: 'weekly' as 'weekly' | 'monthly' | 'byType',
    // Nueva configuración dinámica para gráficos
    dynamicChart: {
      type: 'bar' as 'bar' | 'line' | 'pie' | 'area',
      dataKey: 'count' as 'count' | 'duration',
      groupBy: 'week' as 'week' | 'month' | 'type' | 'day',
      colors: ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1'],
      showLegend: true,
      showGrid: true,
    },
  });

  // Configuración de temas
  const themes = {
    purple: {
      gradient: 'from-purple-600 to-indigo-700',
      primary: 'bg-purple-600',
      primaryHover: 'hover:bg-purple-700',
      border: 'border-purple-500',
      text: 'text-purple-600',
    },
    blue: {
      gradient: 'from-blue-600 to-cyan-700',
      primary: 'bg-blue-600',
      primaryHover: 'hover:bg-blue-700',
      border: 'border-blue-500',
      text: 'text-blue-600',
    },
    green: {
      gradient: 'from-green-600 to-emerald-700',
      primary: 'bg-green-600',
      primaryHover: 'hover:bg-green-700',
      border: 'border-green-500',
      text: 'text-green-600',
    },
    dark: {
      gradient: 'from-gray-800 to-gray-900',
      primary: 'bg-gray-800',
      primaryHover: 'hover:bg-gray-900',
      border: 'border-gray-700',
      text: 'text-gray-800',
    },
  };

  const currentTheme = themes[uiConfig.theme];

  // Estado para Generative UI avanzado (análisis y dashboard)
  const [analysisState, setAnalysisState] = useState<{
    status: 'idle' | 'analyzing' | 'complete' | 'error';
    progress?: number;
    currentStep?: string;
    steps?: string[];
    results?: any;
    error?: string;
  }>({
    status: 'idle',
  });

  const [showDashboard, setShowDashboard] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editandoId !== null) {
      // Editar entrenamiento existente
      setEntrenamientos(
        entrenamientos.map((ent) =>
          ent.id === editandoId
            ? {
              ...ent,
              nombre: formData.nombre,
              diaHora: formData.diaHora,
              descripcion: formData.descripcion,
              duracion: parseInt(formData.duracion),
            }
            : ent
        )
      );
      setEditandoId(null);
    } else {
      // Crear nuevo entrenamiento
      const nuevoEntrenamiento: Entrenamiento = {
        id: Date.now(),
        nombre: formData.nombre,
        diaHora: formData.diaHora,
        descripcion: formData.descripcion,
        duracion: parseInt(formData.duracion),
      };
      setEntrenamientos([...entrenamientos, nuevoEntrenamiento]);
    }

    // Limpiar formulario
    setFormData({ nombre: "", diaHora: "", descripcion: "", duracion: "" });
  };

  const editarEntrenamiento = (id: number) => {
    const entrenamiento = entrenamientos.find((e) => e.id === id);
    if (entrenamiento) {
      setFormData({
        nombre: entrenamiento.nombre,
        diaHora: entrenamiento.diaHora,
        descripcion: entrenamiento.descripcion,
        duracion: entrenamiento.duracion.toString(),
      });
      setEditandoId(id);
    }
  };

  const eliminarEntrenamiento = (id: number) => {
    if (confirm("¿Estás seguro de eliminar este entrenamiento?")) {
      setEntrenamientos(entrenamientos.filter((e) => e.id !== id));
    }
  };

  const cancelarEdicion = () => {
    setFormData({ nombre: "", diaHora: "", descripcion: "", duracion: "" });
    setEditandoId(null);
  };

  const formatearFecha = (fecha: string) => {
    const date = new Date(fecha);
    return date.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Componente de gráfico para estadísticas
  const WorkoutChart = () => {
    // Evitar hydration mismatch usando solo cliente
    const [isClient, setIsClient] = useState(false);

    useState(() => {
      setIsClient(true);
    });

    if (!isClient) return null;

    if (uiConfig.chartType === 'weekly') {
      // Agrupar entrenamientos por semana
      const weeklyData = entrenamientos.reduce((acc, ent) => {
        const date = new Date(ent.diaHora);
        const weekStart = new Date(date);
        weekStart.setDate(date.getDate() - date.getDay());
        const weekKey = `${weekStart.getDate()}/${weekStart.getMonth() + 1}`;
        acc[weekKey] = (acc[weekKey] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      return (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">Entrenamientos por Semana</h3>
          {Object.entries(weeklyData).map(([week, count]) => (
            <div key={week} className="flex items-center gap-4">
              <span className="w-24 text-sm text-gray-600">{week}</span>
              <div className="flex-1 bg-gray-200 rounded-full h-6">
                <div
                  className={`${currentTheme.primary} h-6 rounded-full flex items-center justify-end pr-2`}
                  style={{ width: `${(count / Math.max(...Object.values(weeklyData))) * 100}%` }}
                >
                  <span className="text-white text-xs font-bold">{count}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    } else if (uiConfig.chartType === 'byType') {
      // Agrupar por tipo de entrenamiento
      const typeData = entrenamientos.reduce((acc, ent) => {
        acc[ent.nombre] = (acc[ent.nombre] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      return (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">Entrenamientos por Tipo</h3>
          {Object.entries(typeData).map(([type, count]) => (
            <div key={type} className="flex items-center gap-4">
              <span className="w-32 text-sm text-gray-600 truncate">{type}</span>
              <div className="flex-1 bg-gray-200 rounded-full h-6">
                <div
                  className={`${currentTheme.primary} h-6 rounded-full flex items-center justify-end pr-2`}
                  style={{ width: `${(count / Math.max(...Object.values(typeData))) * 100}%` }}
                >
                  <span className="text-white text-xs font-bold">{count}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    } else {
      // Duración total por mes
      const monthlyDuration = entrenamientos.reduce((acc, ent) => {
        const date = new Date(ent.diaHora);
        const monthKey = date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long' });
        acc[monthKey] = (acc[monthKey] || 0) + ent.duracion;
        return acc;
      }, {} as Record<string, number>);

      return (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">Duración Total por Mes (minutos)</h3>
          {Object.entries(monthlyDuration).map(([month, duration]) => (
            <div key={month} className="flex items-center gap-4">
              <span className="w-32 text-sm text-gray-600">{month}</span>
              <div className="flex-1 bg-gray-200 rounded-full h-6">
                <div
                  className={`${currentTheme.primary} h-6 rounded-full flex items-center justify-end pr-2`}
                  style={{ width: `${(duration / Math.max(...Object.values(monthlyDuration))) * 100}%` }}
                >
                  <span className="text-white text-xs font-bold">{duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }
  };

  // Exponer el estado de entrenamientos al asistente
  useCopilotReadable({
    description: "Lista de entrenamientos registrados del usuario",
    value: entrenamientos,
  });

  // Acción para crear un nuevo entrenamiento
  useCopilotAction({
    name: "crearEntrenamiento",
    description: "Crea un nuevo entrenamiento con los datos proporcionados por el usuario",
    parameters: [
      {
        name: "nombre",
        type: "string",
        description: "Nombre del entrenamiento (ej: 'Cardio matutino', 'Pesas')",
        required: true,
      },
      {
        name: "diaHora",
        type: "string",
        description: "Fecha y hora del entrenamiento en formato ISO (ej: '2025-11-21T07:00')",
        required: true,
      },
      {
        name: "descripcion",
        type: "string",
        description: "Descripción opcional del entrenamiento",
        required: false,
      },
      {
        name: "duracion",
        type: "number",
        description: "Duración del entrenamiento en minutos",
        required: true,
      },
    ],
    handler: async ({ nombre, diaHora, descripcion, duracion }) => {
      const nuevoEntrenamiento: Entrenamiento = {
        id: Date.now(),
        nombre,
        diaHora,
        descripcion: descripcion || "",
        duracion,
      };
      setEntrenamientos([...entrenamientos, nuevoEntrenamiento]);
      return `Entrenamiento "${nombre}" creado exitosamente para ${formatearFecha(diaHora)}`;
    },
  });

  // Acción para editar un entrenamiento existente
  useCopilotAction({
    name: "editarEntrenamiento",
    description: "Edita un entrenamiento existente. Usa el ID del entrenamiento que quieres modificar.",
    parameters: [
      {
        name: "id",
        type: "number",
        description: "ID del entrenamiento a editar",
        required: true,
      },
      {
        name: "nombre",
        type: "string",
        description: "Nuevo nombre del entrenamiento",
        required: false,
      },
      {
        name: "diaHora",
        type: "string",
        description: "Nueva fecha y hora en formato ISO",
        required: false,
      },
      {
        name: "descripcion",
        type: "string",
        description: "Nueva descripción",
        required: false,
      },
      {
        name: "duracion",
        type: "number",
        description: "Nueva duración en minutos",
        required: false,
      },
    ],
    handler: async ({ id, nombre, diaHora, descripcion, duracion }) => {
      const entrenamiento = entrenamientos.find((e) => e.id === id);
      if (!entrenamiento) {
        return `No se encontró un entrenamiento con ID ${id}`;
      }

      setEntrenamientos(
        entrenamientos.map((ent) =>
          ent.id === id
            ? {
              ...ent,
              nombre: nombre || ent.nombre,
              diaHora: diaHora || ent.diaHora,
              descripcion: descripcion !== undefined ? descripcion : ent.descripcion,
              duracion: duracion || ent.duracion,
            }
            : ent
        )
      );
      return `Entrenamiento "${entrenamiento.nombre}" actualizado exitosamente`;
    },
  });

  // Acción para eliminar un entrenamiento
  useCopilotAction({
    name: "eliminarEntrenamiento",
    description: "Elimina un entrenamiento existente usando su ID",
    parameters: [
      {
        name: "id",
        type: "number",
        description: "ID del entrenamiento a eliminar",
        required: true,
      },
    ],
    handler: async ({ id }) => {
      const entrenamiento = entrenamientos.find((e) => e.id === id);
      if (!entrenamiento) {
        return `No se encontró un entrenamiento con ID ${id}`;
      }

      setEntrenamientos(entrenamientos.filter((e) => e.id !== id));
      return `Entrenamiento "${entrenamiento.nombre}" eliminado exitosamente`;
    },
  });

  // Acción para mostrar/ocultar gráfico (Generative UI)
  useCopilotAction({
    name: "toggleChart",
    description: "Muestra u oculta el gráfico de estadísticas de entrenamientos. Puede mostrar diferentes tipos de gráficos.",
    parameters: [
      {
        name: "show",
        type: "boolean",
        description: "true para mostrar el gráfico, false para ocultarlo",
        required: true,
      },
      {
        name: "chartType",
        type: "string",
        description: "Tipo de gráfico: 'weekly' (por semana), 'monthly' (duración por mes), 'byType' (por tipo de entrenamiento)",
        required: false,
      },
    ],
    handler: async ({ show, chartType }) => {
      setUIConfig(prev => ({
        ...prev,
        showChart: show,
        chartType: (chartType as 'weekly' | 'monthly' | 'byType') || prev.chartType,
      }));

      if (show) {
        const typeNames = {
          weekly: 'entrenamientos por semana',
          monthly: 'duración por mes',
          byType: 'entrenamientos por tipo',
        };
        return `Gráfico de ${typeNames[chartType as keyof typeof typeNames] || typeNames.weekly} mostrado exitosamente`;
      } else {
        return 'Gráfico ocultado';
      }
    },
    render: ({ status, args }) => {
      if (status === 'executing') {
        return (
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-800">
              {args.show ? '📊 Mostrando gráfico...' : '🔄 Ocultando gráfico...'}
            </p>
          </div>
        );
      }
      return null;
    },
  });

  // Acción para modificar el gráfico dinámicamente (Generative UI avanzado)
  useCopilotAction({
    name: "modifyChart",
    description: "Modifica la configuración del gráfico de entrenamientos de forma dinámica. Puede cambiar el tipo de gráfico (bar, line, pie, area), cómo se agrupan los datos (day, week, month, type), qué datos mostrar (count o duration), colores, y opciones de visualización.",
    parameters: [
      {
        name: "type",
        type: "string",
        description: "Tipo de gráfico: 'bar' (barras), 'line' (líneas), 'pie' (circular/pastel), 'area' (área)",
        required: false,
      },
      {
        name: "groupBy",
        type: "string",
        description: "Cómo agrupar los datos: 'day' (por día), 'week' (por semana), 'month' (por mes), 'type' (por tipo de entrenamiento)",
        required: false,
      },
      {
        name: "dataKey",
        type: "string",
        description: "Qué datos mostrar: 'count' (cantidad de entrenamientos) o 'duration' (duración en minutos)",
        required: false,
      },
      {
        name: "colors",
        type: "string",
        description: "Colores para el gráfico, separados por comas (ej: '#8884d8,#82ca9d,#ffc658')",
        required: false,
      },
      {
        name: "showLegend",
        type: "boolean",
        description: "Mostrar leyenda",
        required: false,
      },
      {
        name: "showGrid",
        type: "boolean",
        description: "Mostrar cuadrícula",
        required: false,
      },
    ],
    handler: async ({ type, groupBy, dataKey, colors, showLegend, showGrid }) => {
      const updates: any = {};

      if (type) updates.type = type;
      if (groupBy) updates.groupBy = groupBy;
      if (dataKey) updates.dataKey = dataKey;
      if (colors) updates.colors = colors.split(',').map((c: string) => c.trim());
      if (showLegend !== undefined) updates.showLegend = showLegend;
      if (showGrid !== undefined) updates.showGrid = showGrid;

      setUIConfig(prev => ({
        ...prev,
        showChart: true,
        dynamicChart: {
          ...prev.dynamicChart,
          ...updates,
        },
      }));

      const typeNames: Record<string, string> = {
        bar: 'barras',
        line: 'líneas',
        pie: 'circular',
        area: 'área',
      };

      const groupNames: Record<string, string> = {
        day: 'por día',
        week: 'por semana',
        month: 'por mes',
        type: 'por tipo',
      };

      const dataNames: Record<string, string> = {
        count: 'cantidad de entrenamientos',
        duration: 'duración',
      };

      let message = 'Gráfico modificado: ';
      const changes = [];
      if (type) changes.push(`tipo ${typeNames[type]}`);
      if (groupBy) changes.push(`agrupado ${groupNames[groupBy]}`);
      if (dataKey) changes.push(`mostrando ${dataNames[dataKey]}`);
      if (colors) changes.push('colores personalizados');

      message += changes.join(', ');
      return message || 'Gráfico actualizado';
    },
    render: ({ status, args, result }) => {
      if (status === 'executing') {
        return (
          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <p className="text-purple-800">🎨 Modificando gráfico...</p>
          </div>
        );
      }
      if (status === 'complete' && result) {
        return (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-800">✅ {result}</p>
          </div>
        );
      }
      return null;
    },
  });

  // Acción para cambiar tema (Generative UI)
  useCopilotAction({
    name: "changeTheme",
    description: "Cambia el tema de colores de la aplicación. Temas disponibles: purple (morado), blue (azul), green (verde), dark (oscuro)",
    parameters: [
      {
        name: "theme",
        type: "string",
        description: "Nombre del tema: 'purple', 'blue', 'green', o 'dark'",
        required: true,
      },
    ],
    handler: async ({ theme }) => {
      const validThemes = ['purple', 'blue', 'green', 'dark'];
      if (!validThemes.includes(theme)) {
        return `Tema no válido. Usa: ${validThemes.join(', ')}`;
      }

      setUIConfig(prev => ({
        ...prev,
        theme: theme as 'purple' | 'blue' | 'green' | 'dark',
      }));

      const themeNames = {
        purple: 'Morado',
        blue: 'Azul',
        green: 'Verde',
        dark: 'Oscuro',
      };

      return `Tema cambiado a ${themeNames[theme as keyof typeof themeNames]}`;
    },
    render: ({ status, args, result }) => {
      if (status === 'executing') {
        return (
          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <p className="text-purple-800">🎨 Cambiando tema a {args.theme}...</p>
          </div>
        );
      }
      if (status === 'complete' && result) {
        return (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-800">✅ {result}</p>
          </div>
        );
      }
      return null;
    },
  });

  // Acción para renderizar componentes personalizados (Generative UI avanzado)
  useCopilotAction({
    name: "showSummary",
    description: "Muestra un resumen visual de los entrenamientos del usuario",
    parameters: [],
    handler: async () => {
      const total = entrenamientos.length;
      const totalMinutes = entrenamientos.reduce((sum, e) => sum + e.duracion, 0);
      const avgDuration = total > 0 ? Math.round(totalMinutes / total) : 0;

      return {
        total,
        totalMinutes,
        avgDuration,
        totalHours: Math.round(totalMinutes / 60 * 10) / 10,
      };
    },
    render: ({ status, result }) => {
      if (status === 'executing') {
        return (
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800">📊 Generando resumen...</p>
          </div>
        );
      }

      if (status === 'complete' && result) {
        return (
          <div className="p-6 bg-gradient-to-r from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-purple-900 mb-4">📊 Resumen de Entrenamientos</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-3xl font-bold text-purple-600">{result.total}</p>
                <p className="text-sm text-gray-600">Total de entrenamientos</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-3xl font-bold text-indigo-600">{result.totalHours}h</p>
                <p className="text-sm text-gray-600">Horas totales</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-3xl font-bold text-blue-600">{result.totalMinutes}</p>
                <p className="text-sm text-gray-600">Minutos totales</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-3xl font-bold text-cyan-600">{result.avgDuration}</p>
                <p className="text-sm text-gray-600">Duración promedio (min)</p>
              </div>
            </div>
          </div>
        );
      }

      return null;
    },
  });

  // Acción para analizar entrenamientos (Generative UI con estado en tiempo real)
  useCopilotAction({
    name: "analyzeWorkouts",
    description: "Analiza los entrenamientos del usuario y genera insights, recomendaciones y patrones. Muestra el progreso del análisis en tiempo real.",
    parameters: [],
    handler: async () => {
      // Simular análisis con pasos
      setAnalysisState({
        status: 'analyzing',
        progress: 0,
        currentStep: 'Iniciando análisis...',
      });

      await new Promise(resolve => setTimeout(resolve, 500));

      setAnalysisState(prev => ({
        ...prev,
        progress: 20,
        currentStep: 'Recopilando datos de entrenamientos...',
      }));

      await new Promise(resolve => setTimeout(resolve, 800));

      setAnalysisState(prev => ({
        ...prev,
        progress: 40,
        currentStep: 'Identificando patrones...',
      }));

      await new Promise(resolve => setTimeout(resolve, 1000));

      setAnalysisState(prev => ({
        ...prev,
        progress: 60,
        currentStep: 'Calculando métricas...',
      }));

      await new Promise(resolve => setTimeout(resolve, 800));

      setAnalysisState(prev => ({
        ...prev,
        progress: 80,
        currentStep: 'Generando recomendaciones...',
      }));

      await new Promise(resolve => setTimeout(resolve, 1000));

      // Calcular resultados
      const totalWorkouts = entrenamientos.length;
      const totalDuration = entrenamientos.reduce((sum, e) => sum + e.duracion, 0);
      const avgDuration = totalWorkouts > 0 ? Math.round(totalDuration / totalWorkouts) : 0;

      const workoutTypes = entrenamientos.reduce((acc, e) => {
        acc[e.nombre] = (acc[e.nombre] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const mostCommonType = Object.entries(workoutTypes).sort((a, b) => b[1] - a[1])[0]?.[0];

      const patterns = [];
      const recommendations = [];

      if (totalWorkouts > 0) {
        patterns.push(`Tienes ${totalWorkouts} entrenamientos registrados con una duración promedio de ${avgDuration} minutos.`);

        if (mostCommonType) {
          patterns.push(`Tu tipo de entrenamiento más frecuente es "${mostCommonType}".`);
        }

        const now = new Date();
        const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        const thisWeek = entrenamientos.filter(e => new Date(e.diaHora) >= oneWeekAgo).length;

        if (thisWeek > 0) {
          patterns.push(`Esta semana has realizado ${thisWeek} entrenamientos.`);
        }

        // Recomendaciones
        if (avgDuration < 30) {
          recommendations.push('Considera aumentar la duración de tus entrenamientos a al menos 30 minutos para mejores resultados.');
        }

        if (thisWeek < 3) {
          recommendations.push('Intenta entrenar al menos 3 veces por semana para mantener la consistencia.');
        }

        if (Object.keys(workoutTypes).length === 1) {
          recommendations.push('Añade variedad a tu rutina con diferentes tipos de entrenamiento.');
        }

        if (totalDuration > 0) {
          recommendations.push('¡Sigue así! La consistencia es clave para alcanzar tus objetivos.');
        }
      } else {
        patterns.push('Aún no tienes entrenamientos registrados.');
        recommendations.push('Comienza registrando tu primer entrenamiento para empezar a ver tu progreso.');
      }

      setAnalysisState({
        status: 'complete',
        progress: 100,
        results: {
          totalWorkouts,
          totalDuration,
          averageDuration: avgDuration,
          mostCommonType,
          patterns,
          recommendations,
        },
      });

      return 'Análisis completado exitosamente';
    },
  });

  // Acción para mostrar/ocultar dashboard
  useCopilotAction({
    name: "toggleDashboard",
    description: "Muestra u oculta el dashboard dinámico con métricas y estadísticas de entrenamientos.",
    parameters: [
      {
        name: "show",
        type: "boolean",
        description: "true para mostrar el dashboard, false para ocultarlo",
        required: true,
      },
    ],
    handler: async ({ show }) => {
      setShowDashboard(show);
      return show ? 'Dashboard mostrado' : 'Dashboard ocultado';
    },
  });

  return (
    <CopilotSidebar
      defaultOpen={true}
      instructions={
        "Eres un asistente personal para gestionar entrenamientos. " +
        "Puedes ayudar al usuario a crear, editar y eliminar entrenamientos. " +
        "También puedes MODIFICAR LA INTERFAZ DINÁMICAMENTE: " +
        "1) Usa 'toggleChart' para mostrar/ocultar gráficos. " +
        "2) Usa 'modifyChart' para cambiar el tipo de gráfico (barras, líneas, circular, área), " +
        "agrupar datos (por día, semana, mes, tipo), mostrar cantidad o duración, cambiar colores, etc. " +
        "3) Usa 'changeTheme' para cambiar el tema de colores (purple, blue, green, dark). " +
        "4) Usa 'analyzeWorkouts' para ANALIZAR los entrenamientos y generar insights y recomendaciones. " +
        "El análisis muestra progreso en tiempo real con pasos visuales. " +
        "5) Usa 'toggleDashboard' para mostrar/ocultar un dashboard dinámico con métricas. " +
        "Cuando el usuario pida análisis, patrones, recomendaciones o insights, usa 'analyzeWorkouts'. " +
        "Cuando pida ver un dashboard o resumen visual, usa 'toggleDashboard'. " +
        "Sé creativo y adapta la interfaz a lo que el usuario solicite. " +
        "Sé amable, útil y responde en español."
      }
      labels={{
        title: "Asistente de Entrenamientos",
        initial: "¡Hola! Puedo ayudarte a gestionar tus entrenamientos. ¿Qué te gustaría hacer?",
      }}
    >
      <div className={`min-h-screen bg-gradient-to-br ${currentTheme.gradient} py-8 px-4`}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white text-center mb-8">
            📋 Registro de Entrenamientos
          </h1>

          {/* Gráfico de estadísticas (Generative UI) */}
          {uiConfig.showChart && entrenamientos.length > 0 && (
            <div className="bg-white rounded-lg shadow-xl p-6 mb-8">
              <DynamicWorkoutChart
                entrenamientos={entrenamientos}
                config={uiConfig.dynamicChart}
              />
            </div>
          )}

          {/* Análisis en tiempo real (Generative UI avanzado) */}
          {analysisState.status !== 'idle' && (
            <div className="mb-8">
              <WorkoutAnalyzer state={analysisState} />
            </div>
          )}

          {/* Dashboard dinámico (Generative UI) */}
          {showDashboard && (
            <div className="mb-8">
              <DynamicDashboard entrenamientos={entrenamientos} />
            </div>
          )}

          {/* Formulario */}
          <div className="bg-white rounded-lg shadow-xl p-6 mb-8">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">
              {editandoId ? "Editar Entrenamiento" : "Nuevo Entrenamiento"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre del Entrenamiento *
                </label>
                <input
                  type="text"
                  required
                  value={formData.nombre}
                  onChange={(e) =>
                    setFormData({ ...formData, nombre: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Ej: Cardio matutino"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Día y Hora *
                </label>
                <input
                  type="datetime-local"
                  required
                  value={formData.diaHora}
                  onChange={(e) =>
                    setFormData({ ...formData, diaHora: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descripción
                </label>
                <textarea
                  rows={3}
                  value={formData.descripcion}
                  onChange={(e) =>
                    setFormData({ ...formData, descripcion: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Describe tu entrenamiento..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duración (minutos) *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.duracion}
                  onChange={(e) =>
                    setFormData({ ...formData, duracion: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="60"
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className={`flex-1 bg-gradient-to-r ${currentTheme.gradient} text-white py-3 rounded-lg font-semibold ${currentTheme.primaryHover} transition-all shadow-lg`}
                >
                  {editandoId ? "Actualizar Entrenamiento" : "Guardar Entrenamiento"}
                </button>
                {editandoId && (
                  <button
                    type="button"
                    onClick={cancelarEdicion}
                    className="px-6 bg-gray-500 text-white py-3 rounded-lg font-semibold hover:bg-gray-600 transition-all"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Lista de Entrenamientos */}
          <div className="bg-white rounded-lg shadow-xl p-6">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">
              Mis Entrenamientos
            </h2>

            {entrenamientos.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No hay entrenamientos registrados aún. ¡Crea tu primer entrenamiento arriba!
              </div>
            ) : (
              <div className="space-y-4">
                {entrenamientos.map((entrenamiento) => (
                  <div
                    key={entrenamiento.id}
                    className={`border-l-4 ${currentTheme.border} bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-gray-800">
                        {entrenamiento.nombre}
                      </h3>
                      <div className="flex gap-2">
                        <button
                          onClick={() => editarEntrenamiento(entrenamiento.id)}
                          className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm font-medium"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => eliminarEntrenamiento(entrenamiento.id)}
                          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm font-medium"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                    <div className="space-y-1 text-gray-600">
                      <p className="flex items-center gap-2">
                        📅 {formatearFecha(entrenamiento.diaHora)}
                      </p>
                      {entrenamiento.descripcion && (
                        <p className="flex items-center gap-2">
                          📝 {entrenamiento.descripcion}
                        </p>
                      )}
                      <p className="inline-block mt-2 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        ⏱️ {entrenamiento.duracion} minutos
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </CopilotSidebar>
  );
}
