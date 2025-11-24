"use client";

import { useState, useEffect } from 'react';

interface AnalysisState {
    status: 'idle' | 'analyzing' | 'complete' | 'error';
    progress?: number;
    currentStep?: string;
    steps?: string[];
    results?: {
        totalWorkouts: number;
        totalDuration: number;
        averageDuration: number;
        mostCommonType?: string;
        recommendations?: string[];
        patterns?: string[];
    };
    error?: string;
}

interface Props {
    state: AnalysisState;
}

export default function WorkoutAnalyzer({ state }: Props) {
    const [displayedSteps, setDisplayedSteps] = useState<string[]>([]);

    useEffect(() => {
        if (state.currentStep && !displayedSteps.includes(state.currentStep)) {
            setDisplayedSteps(prev => [...prev, state.currentStep!]);
        }
    }, [state.currentStep]);

    if (state.status === 'idle') {
        return null;
    }

    if (state.status === 'error') {
        return (
            <div className="p-6 bg-red-50 border-2 border-red-200 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">❌</span>
                    <h3 className="text-xl font-bold text-red-900">Error en el Análisis</h3>
                </div>
                <p className="text-red-700">{state.error || 'Ocurrió un error desconocido'}</p>
            </div>
        );
    }

    if (state.status === 'analyzing') {
        return (
            <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                    <div className="animate-spin text-3xl">🔄</div>
                    <h3 className="text-xl font-bold text-blue-900">Analizando Entrenamientos...</h3>
                </div>

                {/* Progress Bar */}
                {state.progress !== undefined && (
                    <div className="mb-4">
                        <div className="flex justify-between text-sm text-blue-700 mb-1">
                            <span>Progreso</span>
                            <span>{Math.round(state.progress)}%</span>
                        </div>
                        <div className="w-full bg-blue-200 rounded-full h-3">
                            <div
                                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-500"
                                style={{ width: `${state.progress}%` }}
                            />
                        </div>
                    </div>
                )}

                {/* Current Step */}
                {state.currentStep && (
                    <div className="mb-4 p-3 bg-white rounded-lg border border-blue-300">
                        <p className="text-sm font-medium text-blue-800">
                            <span className="mr-2">▶️</span>
                            {state.currentStep}
                        </p>
                    </div>
                )}

                {/* Steps History */}
                {displayedSteps.length > 0 && (
                    <div className="space-y-2">
                        <p className="text-sm font-semibold text-blue-900 mb-2">Pasos completados:</p>
                        {displayedSteps.map((step, index) => (
                            <div key={index} className="flex items-start gap-2 text-sm text-blue-700">
                                <span className="text-green-500">✓</span>
                                <span>{step}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    }

    if (state.status === 'complete' && state.results) {
        const { results } = state;

        return (
            <div className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                    <span className="text-3xl">✅</span>
                    <h3 className="text-2xl font-bold text-green-900">Análisis Completado</h3>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white p-4 rounded-lg shadow border border-green-200">
                        <p className="text-3xl font-bold text-green-600">{results.totalWorkouts}</p>
                        <p className="text-sm text-gray-600">Total Entrenamientos</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow border border-green-200">
                        <p className="text-3xl font-bold text-blue-600">{results.totalDuration}</p>
                        <p className="text-sm text-gray-600">Minutos Totales</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow border border-green-200">
                        <p className="text-3xl font-bold text-purple-600">{results.averageDuration}</p>
                        <p className="text-sm text-gray-600">Promedio (min)</p>
                    </div>
                    {results.mostCommonType && (
                        <div className="bg-white p-4 rounded-lg shadow border border-green-200">
                            <p className="text-lg font-bold text-indigo-600 truncate">{results.mostCommonType}</p>
                            <p className="text-sm text-gray-600">Más Común</p>
                        </div>
                    )}
                </div>

                {/* Patterns */}
                {results.patterns && results.patterns.length > 0 && (
                    <div className="mb-6">
                        <h4 className="text-lg font-semibold text-green-900 mb-3">📊 Patrones Detectados</h4>
                        <div className="space-y-2">
                            {results.patterns.map((pattern, index) => (
                                <div key={index} className="p-3 bg-white rounded-lg border border-green-200">
                                    <p className="text-sm text-gray-700">{pattern}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Recommendations */}
                {results.recommendations && results.recommendations.length > 0 && (
                    <div>
                        <h4 className="text-lg font-semibold text-green-900 mb-3">💡 Recomendaciones</h4>
                        <div className="space-y-2">
                            {results.recommendations.map((rec, index) => (
                                <div key={index} className="p-3 bg-white rounded-lg border border-green-200 flex items-start gap-2">
                                    <span className="text-yellow-500 text-lg">⭐</span>
                                    <p className="text-sm text-gray-700 flex-1">{rec}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    }

    return null;
}
