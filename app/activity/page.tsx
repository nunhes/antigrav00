"use client";

/*
  PÁXINA DE HISTORIAL DE ACTIVIDADE
  ---------------------------------
  Aquí mostramos unha lista completa de todo o que fixo o usuario.
  
  RETO DE PROGRAMACIÓN:
  Os nosos datos están en 3 listas separadas (exercicios, biometría, dieta).
  Para mostralos nunha soa lista cronolóxica, temos que:
  1. Combinar as listas.
  2. Engadir unha etiqueta ('category') para saber de que tipo é cada un.
  3. Ordenalas por data (da máis recente á máis antiga).
*/

import { useFitnessData } from "@/hooks/useFitnessData";
import { Card } from "@/components/ui/Card";
import { Activity, Dumbbell, Scale, Apple, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ActivityPage() {
    const { data } = useFitnessData();

    // 1. COMBINACIÓN DE DATOS (MERGE)
    // Usamos o operador Spread (...) para sacar os elementos de cada lista e poñelos nunha nova.
    const allLogs = [
        // Mapeamos cada lista para engadir a propiedade "category"
        ...data.exercises.map(e => ({ ...e, category: 'workout' as const })),
        ...data.biometrics.map(b => ({ ...b, category: 'body' as const })),
        ...data.diet.map(d => ({ ...d, category: 'food' as const })),
    ]
        // 2. ORDENACIÓN (SORT)
        // Ordenamos por data descendente (o máis novo primeiro).
        // Convertemos as datas a milisegundos (getTime()) para poder restalas.
        // b - a = Descendente. a - b = Ascendente.
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    // 3. FUNCIÓNS AUXILIARES DE RENDERIZADO
    // Para manter o JSX limpo, sacamos a lóxica de elixir iconas e cores fóra.

    const getIcon = (category: string) => {
        switch (category) {
            case 'workout': return Dumbbell;
            case 'body': return Scale;
            case 'food': return Apple;
            default: return Activity;
        }
    }

    const getColor = (category: string) => {
        switch (category) {
            case 'workout': return "text-primary bg-primary/10";
            case 'body': return "text-blue-500 bg-blue-100";
            case 'food': return "text-green-500 bg-green-100";
            default: return "text-gray-500 bg-gray-100";
        }
    }

    return (
        <div className="space-y-6">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-foreground">Historial</h1>
                <p className="text-muted-foreground">A túa liña de tempo completa</p>
            </header>

            <div className="space-y-4">
                {/* Renderizado condicional: Lista baleira vs Lista con datos */}
                {allLogs.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                        <Clock className="w-12 h-12 mx-auto mb-4 opacity-20" />
                        <p>Aínda non hai actividade rexistrada.</p>
                    </div>
                ) : (
                    // Percorremos a lista combinada e pintamos unha tarxeta por cada elemento
                    allLogs.map((log) => {
                        const Icon = getIcon(log.category);
                        const colorClass = getColor(log.category);

                        return (
                            <Card key={log.id} className="flex items-center gap-4 p-4">
                                {/* Icona coa cor correspondente */}
                                <div className={cn("p-3 rounded-2xl", colorClass)}>
                                    <Icon className="w-5 h-5" />
                                </div>

                                {/* Datos da actividade */}
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        {/* Título dinámico: Se é exercicio mostra o tipo (Correr), senón a categoría */}
                                        <h3 className="font-semibold capitalize">
                                            {log.category === 'workout' ? (log as any).type : log.category}
                                        </h3>
                                        <span className="text-xs text-muted-foreground">{log.date}</span>
                                    </div>

                                    {/* Detalles específicos segundo o tipo */}
                                    <p className="text-sm text-muted-foreground">
                                        {log.category === 'workout' && `${(log as any).duration} min • ${(log as any).intensity}`}
                                        {log.category === 'body' && `${(log as any).weight} kg`}
                                        {log.category === 'food' && `${(log as any).calories} kcal`}
                                    </p>
                                </div>
                            </Card>
                        );
                    })
                )}
            </div>
        </div>
    );
}
