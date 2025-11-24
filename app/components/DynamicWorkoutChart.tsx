"use client";

import { useState } from 'react';
import {
    BarChart,
    LineChart,
    PieChart,
    AreaChart,
    Bar,
    Line,
    Pie,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Cell,
} from 'recharts';

interface Entrenamiento {
    id: number;
    nombre: string;
    diaHora: string;
    descripcion: string;
    duracion: number;
}

interface DynamicChartConfig {
    type: 'bar' | 'line' | 'pie' | 'area';
    dataKey: 'count' | 'duration';
    groupBy: 'week' | 'month' | 'type' | 'day';
    colors: string[];
    showLegend: boolean;
    showGrid: boolean;
}

interface Props {
    entrenamientos: Entrenamiento[];
    config: DynamicChartConfig;
}

export default function DynamicWorkoutChart({ entrenamientos, config }: Props) {
    const [isClient, setIsClient] = useState(false);

    useState(() => {
        setIsClient(true);
    });

    if (!isClient) return null;

    // Preparar datos según la configuración
    const prepareChartData = () => {
        const { groupBy } = config;

        if (groupBy === 'day') {
            const dailyData = entrenamientos.reduce((acc, ent) => {
                const date = new Date(ent.diaHora);
                const dayKey = `${date.getDate()}/${date.getMonth() + 1}`;
                if (!acc[dayKey]) {
                    acc[dayKey] = { name: dayKey, count: 0, duration: 0 };
                }
                acc[dayKey].count += 1;
                acc[dayKey].duration += ent.duracion;
                return acc;
            }, {} as Record<string, any>);
            return Object.values(dailyData);
        } else if (groupBy === 'week') {
            const weeklyData = entrenamientos.reduce((acc, ent) => {
                const date = new Date(ent.diaHora);
                const weekStart = new Date(date);
                weekStart.setDate(date.getDate() - date.getDay());
                const weekKey = `Semana ${weekStart.getDate()}/${weekStart.getMonth() + 1}`;
                if (!acc[weekKey]) {
                    acc[weekKey] = { name: weekKey, count: 0, duration: 0 };
                }
                acc[weekKey].count += 1;
                acc[weekKey].duration += ent.duracion;
                return acc;
            }, {} as Record<string, any>);
            return Object.values(weeklyData);
        } else if (groupBy === 'month') {
            const monthlyData = entrenamientos.reduce((acc, ent) => {
                const date = new Date(ent.diaHora);
                const monthKey = `${date.getMonth() + 1}/${date.getFullYear()}`;
                if (!acc[monthKey]) {
                    acc[monthKey] = { name: monthKey, count: 0, duration: 0 };
                }
                acc[monthKey].count += 1;
                acc[monthKey].duration += ent.duracion;
                return acc;
            }, {} as Record<string, any>);
            return Object.values(monthlyData);
        } else { // type
            const typeData = entrenamientos.reduce((acc, ent) => {
                if (!acc[ent.nombre]) {
                    acc[ent.nombre] = { name: ent.nombre, count: 0, duration: 0 };
                }
                acc[ent.nombre].count += 1;
                acc[ent.nombre].duration += ent.duracion;
                return acc;
            }, {} as Record<string, any>);
            return Object.values(typeData);
        }
    };

    const data = prepareChartData();
    const { type, dataKey, colors, showLegend, showGrid } = config;

    const renderChart = () => {
        if (type === 'bar') {
            return (
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={data}>
                        {showGrid && <CartesianGrid strokeDasharray="3 3" />}
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        {showLegend && <Legend />}
                        <Bar dataKey={dataKey} fill={colors[0]} />
                    </BarChart>
                </ResponsiveContainer>
            );
        } else if (type === 'line') {
            return (
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={data}>
                        {showGrid && <CartesianGrid strokeDasharray="3 3" />}
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        {showLegend && <Legend />}
                        <Line type="monotone" dataKey={dataKey} stroke={colors[0]} strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            );
        } else if (type === 'pie') {
            return (
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie data={data} dataKey={dataKey} nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        {showLegend && <Legend />}
                    </PieChart>
                </ResponsiveContainer>
            );
        } else { // area
            return (
                <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={data}>
                        {showGrid && <CartesianGrid strokeDasharray="3 3" />}
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        {showLegend && <Legend />}
                        <Area type="monotone" dataKey={dataKey} stroke={colors[0]} fill={colors[0]} fillOpacity={0.6} />
                    </AreaChart>
                </ResponsiveContainer>
            );
        }
    };

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">
                Gráfico de Entrenamientos
            </h3>
            {renderChart()}
        </div>
    );
}
