"use client";

import { useState } from 'react';

interface Entrenamiento {
    id: number;
    nombre: string;
    diaHora: string;
    descripcion: string;
    duracion: number;
}

interface DashboardConfig {
    widgets: string[]; // 'summary', 'recent', 'trends', 'goals'
    layout: 'grid' | 'list';
    timeRange: 'week' | 'month' | 'all';
}

interface Props {
    entrenamientos: Entrenamiento[];
    config?: DashboardConfig;
}

export default function DynamicDashboard({ entrenamientos, config }: Props) {
    const defaultConfig: DashboardConfig = {
        widgets: ['summary', 'recent', 'trends'],
        layout: 'grid',
        timeRange: 'week',
    };

    const dashConfig = config || defaultConfig;

    // Calculate metrics
    const totalWorkouts = entrenamientos.length;
    const totalDuration = entrenamientos.reduce((sum, e) => sum + e.duracion, 0);
    const avgDuration = totalWorkouts > 0 ? Math.round(totalDuration / totalWorkouts) : 0;

    // Get recent workouts
    const recentWorkouts = [...entrenamientos]
        .sort((a, b) => new Date(b.diaHora).getTime() - new Date(a.diaHora).getTime())
        .slice(0, 5);

    // Get workout types
    const workoutTypes = entrenamientos.reduce((acc, e) => {
        acc[e.nombre] = (acc[e.nombre] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const mostCommonType = Object.entries(workoutTypes).sort((a, b) => b[1] - a[1])[0]?.[0];

    // Widgets
    const SummaryWidget = () => (
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-xl border-2 border-purple-200 shadow-lg">
            <h3 className="text-xl font-bold text-purple-900 mb-4 flex items-center gap-2">
                <span>📊</span>
                Resumen General
            </h3>
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg shadow">
                    <p className="text-3xl font-bold text-purple-600">{totalWorkouts}</p>
                    <p className="text-sm text-gray-600">Entrenamientos</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                    <p className="text-3xl font-bold text-blue-600">{Math.round(totalDuration / 60)}h</p>
                    <p className="text-sm text-gray-600">Horas Totales</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                    <p className="text-3xl font-bold text-green-600">{avgDuration}</p>
                    <p className="text-sm text-gray-600">Promedio (min)</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                    <p className="text-lg font-bold text-indigo-600 truncate">{mostCommonType || 'N/A'}</p>
                    <p className="text-sm text-gray-600">Más Frecuente</p>
                </div>
            </div>
        </div>
    );

    const RecentWidget = () => (
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200 shadow-lg">
            <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                <span>🕐</span>
                Entrenamientos Recientes
            </h3>
            <div className="space-y-3">
                {recentWorkouts.length > 0 ? (
                    recentWorkouts.map((workout) => (
                        <div key={workout.id} className="bg-white p-3 rounded-lg shadow border border-blue-200">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-semibold text-gray-800">{workout.nombre}</p>
                                    <p className="text-sm text-gray-600">
                                        {new Date(workout.diaHora).toLocaleDateString('es-ES', {
                                            month: 'short',
                                            day: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </p>
                                </div>
                                <span className="text-sm font-bold text-blue-600">{workout.duracion} min</span>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 text-center py-4">No hay entrenamientos recientes</p>
                )}
            </div>
        </div>
    );

    const TrendsWidget = () => {
        // Calculate weekly trend
        const now = new Date();
        const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        const twoWeeksAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);

        const thisWeek = entrenamientos.filter(e => new Date(e.diaHora) >= oneWeekAgo).length;
        const lastWeek = entrenamientos.filter(e => {
            const date = new Date(e.diaHora);
            return date >= twoWeeksAgo && date < oneWeekAgo;
        }).length;

        const trend = lastWeek > 0 ? ((thisWeek - lastWeek) / lastWeek) * 100 : 0;
        const trendIcon = trend > 0 ? '📈' : trend < 0 ? '📉' : '➡️';
        const trendColor = trend > 0 ? 'text-green-600' : trend < 0 ? 'text-red-600' : 'text-gray-600';

        return (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border-2 border-green-200 shadow-lg">
                <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
                    <span>📈</span>
                    Tendencias
                </h3>
                <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-600">Esta semana</span>
                            <span className="text-2xl font-bold text-green-600">{thisWeek}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Semana anterior</span>
                            <span className="text-lg font-semibold text-gray-500">{lastWeek}</span>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow flex items-center justify-between">
                        <span className="text-sm text-gray-600">Cambio</span>
                        <div className="flex items-center gap-2">
                            <span className="text-2xl">{trendIcon}</span>
                            <span className={`text-xl font-bold ${trendColor}`}>
                                {trend > 0 ? '+' : ''}{Math.round(trend)}%
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const GoalsWidget = () => (
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl border-2 border-yellow-200 shadow-lg">
            <h3 className="text-xl font-bold text-yellow-900 mb-4 flex items-center gap-2">
                <span>🎯</span>
                Objetivos
            </h3>
            <div className="space-y-3">
                <div className="bg-white p-4 rounded-lg shadow">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Meta Semanal (5 entrenamientos)</span>
                        <span className="text-sm font-bold text-yellow-600">{Math.min(thisWeek, 5)}/5</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                            className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full"
                            style={{ width: `${Math.min((thisWeek / 5) * 100, 100)}%` }}
                        />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Tiempo Total (300 min/semana)</span>
                        <span className="text-sm font-bold text-yellow-600">
                            {entrenamientos.filter(e => new Date(e.diaHora) >= oneWeekAgo).reduce((sum, e) => sum + e.duracion, 0)}/300
                        </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                            className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full"
                            style={{
                                width: `${Math.min(
                                    (entrenamientos.filter(e => new Date(e.diaHora) >= oneWeekAgo).reduce((sum, e) => sum + e.duracion, 0) / 300) * 100,
                                    100
                                )}%`,
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );

    const widgetComponents: Record<string, () => JSX.Element> = {
        summary: SummaryWidget,
        recent: RecentWidget,
        trends: TrendsWidget,
        goals: GoalsWidget,
    };

    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisWeek = entrenamientos.filter(e => new Date(e.diaHora) >= oneWeekAgo).length;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">Dashboard Dinámico</h2>
                <span className="text-sm text-gray-500">Actualizado en tiempo real</span>
            </div>

            <div className={dashConfig.layout === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-6'}>
                {dashConfig.widgets.map((widget) => {
                    const Component = widgetComponents[widget];
                    return Component ? <Component key={widget} /> : null;
                })}
            </div>
        </div>
    );
}
