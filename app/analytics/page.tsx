"use client";

/*
  PÁXINA DE ANALÍTICAS
  --------------------
  A programación non é só poñer botóns, a miúdo é transformar datos (Data Transformation).
  Aquí collemos os datos brutos (listas de rexistros) e calculamos totais por día
  para que a gráfica os entenda.

  CONCEPTOS CLAVE:
  - .map(): Transforma cada elemento dunha lista (Ex: "Rexistro completo" -> "Só data e peso").
  - .reduce(): Reduce unha lista a un único valor ou a unha nova estrutura acumulada
    (Ex: "Lista de 10 comidas do luns" -> "Total de 2500 calorías o luns").
*/

import { useFitnessData } from "@/hooks/useFitnessData";
import { ProgressChart } from "@/components/charts/ProgressChart";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";

export default function AnalyticsPage() {
    const { data } = useFitnessData();

    // 1. ANÁLISE DE PESO (SINXELO)
    // O peso xa é un dato único por día (normalmente), así que só collemos o que nos interesa.
    // Transformamos: { id: "1", weight: 70, date: "2023..." } -> { date: "2023...", value: 70 }
    const weightData = data.biometrics.map(b => ({ date: b.date, value: b.weight }));

    // 2. ANÁLISE DE CALORÍAS (AGREGACIÓN)
    // Problema: O usuario pode ter almorzo, xantar e cea (3 rexistros o mesmo día).
    // Solución: Temos que sumar tódalas calorías do mesmo día.
    const caloriesData = data.diet.reduce((acc, curr) => {
        // Buscamos se xa temos un grupo para este día na nosa lista acumulada (acc)
        const existing = acc.find(item => item.date === curr.date);

        if (existing) {
            // Se existe, sumamos as calorías ao total dese día
            existing.value += curr.calories;
        } else {
            // Se non existe (é a primeira comida dese día lida), creamos unha nova entrada
            acc.push({ date: curr.date, value: curr.calories });
        }
        return acc; // Devolvemos o acumulador actualizado
    }, [] as { date: string, value: number }[]);

    // 3. ANÁLISE DE ACTIVIDADE (AGREGACIÓN)
    // Igual que as calorías: sumamos os minutos de exercicio por día.
    const activityData = data.exercises.reduce((acc, curr) => {
        const existing = acc.find(item => item.date === curr.date);
        if (existing) {
            existing.value += curr.duration;
        } else {
            acc.push({ date: curr.date, value: curr.duration });
        }
        return acc;
    }, [] as { date: string, value: number }[]);

    return (
        <div className="space-y-6">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-foreground">Analíticas</h1>
                <p className="text-muted-foreground">Visualiza as túas tendencias de progreso</p>
            </header>

            <div className="grid gap-6">
                {/* Gráfica principal: Peso (cor rosa) */}
                <ProgressChart title="Tendencia de Peso (kg)" data={weightData} color="#FF8BA7" />

                {/* Grilla 2 columnas para as outras métricas */}
                <div className="grid md:grid-cols-2 gap-6">
                    <ProgressChart title="Calorías Diarias (kcal)" data={caloriesData} color="#A0C4FF" />
                    <ProgressChart title="Duración Actividade (min)" data={activityData} color="#FFC6FF" />
                </div>
            </div>

            {/* 
         ESTADO BALEIRO (EMPTY STATE)
         É importante darlle feedback ao usuario cando non hai datos, para que non pense que rompeu.
      */}
            {weightData.length === 0 && caloriesData.length === 0 && activityData.length === 0 && (
                <Card className="bg-input/50 border-dashed border-2">
                    <CardHeader>
                        <CardTitle className="text-center text-muted-foreground font-normal">
                            Non hai datos rexistrados. Comeza a rexistrar para ver analíticas!
                        </CardTitle>
                    </CardHeader>
                </Card>
            )}
        </div>
    );
}
