"use client";

/*
  PÁXINA PRINCIPAL (DASHBOARD)
  ----------------------------
  Esta é a primeira páxina que o usuario ve.
  O seu traballo é coller os datos brutos e mostralos de forma bonita.

  CONCEPTOS CLAVE:
  - Hooks: Usamos o noso propio hook 'useFitnessData' para obter os datos.
  - Filtrado (filter): Para coller só os datos de "Hoxe".
  - Redución (reduce): Para sumar totais (ex: total minutos adestrados).
  - Compoñentes: Usamos <Card>, <Header>, etc. para non repetir HTML.
*/

import { useFitnessData } from "@/hooks/useFitnessData";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Activity, Flame, Scale, TrendingUp } from "lucide-react";
import { ProgressChart } from "@/components/charts/ProgressChart";
import { SmartAnalysis } from "@/components/dashboard/SmartAnalysis";

export default function Home() {
  // 1. OBTENCIÓN DE DATOS
  // Chamamos ao noso "cerebro" para que nos dea os datos
  const { data, isLoaded } = useFitnessData();

  // Se aínda está lendo do disco, mostramos "Cargando..."
  if (!isLoaded) {
    return <div className="p-8 text-center text-muted-foreground">Cargando datos...</div>;
  }

  // 2. CÁLCULOS (LÓXICA DE NEGOCIO)
  // Obtemos a data de hoxe en formato YYYY-MM-DD
  const today = new Date().toISOString().split('T')[0];

  // Filtramos só os rexistros que coincidan coa data de hoxe
  const todayExercises = data.exercises.filter(e => e.date === today);
  const todayDiet = data.diet.filter(d => d.date === today);

  // Sumamos os minutos totais usando .reduce()
  // acc = acumulador (suma parcial), curr = elemento actual
  const activeMinutes = todayExercises.reduce((acc, curr) => acc + curr.duration, 0);
  const caloriesIn = todayDiet.reduce((acc, curr) => acc + curr.calories, 0);

  // Obtemos o último peso rexistrado (asumindo que o primeiro da lista é o máis recente)
  const currentWeight = data.biometrics.length > 0
    ? data.biometrics[0].weight
    : "--";

  // Preparamos os datos para a gráfica (mapeamos obxectos a un formato simple)
  const weightData = data.biometrics.map(b => ({ date: b.date, value: b.weight }));

  // 3. RENDERIZADO (O VISUAL)
  return (
    <div className="space-y-8">
      {/* TÍTULO E SAÚDO */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Ola, amigo</h1>
          <p className="text-muted-foreground">Aquí está a túa actividade diaria</p>
        </div>
        <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
          <span className="font-bold text-primary">IB</span>
        </div>
      </header>

      {/* TARXETAS DE RESUMO (GRID DE 4 COLUMNAS) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Tarxeta 1: Tempo Activo */}
        <Card noPadding className="p-4 bg-orange-50 border-orange-100">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-orange-600">
              <Activity className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase">Tempo Activo</span>
            </div>
            <div className="text-2xl font-bold text-foreground">{activeMinutes} <span className="text-sm font-normal text-muted-foreground">min</span></div>
          </div>
        </Card>

        {/* Tarxeta 2: Calorías */}
        <Card noPadding className="p-4 bg-green-50 border-green-100">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-green-600">
              <Flame className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase">Calorías</span>
            </div>
            <div className="text-2xl font-bold text-foreground">{caloriesIn} <span className="text-sm font-normal text-muted-foreground">kcal</span></div>
          </div>
        </Card>

        {/* Tarxeta 3: Peso */}
        <Card noPadding className="p-4 bg-blue-50 border-blue-100">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-blue-600">
              <Scale className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase">Peso Actual</span>
            </div>
            <div className="text-2xl font-bold text-foreground">{currentWeight} <span className="text-sm font-normal text-muted-foreground">kg</span></div>
          </div>
        </Card>

        {/* Tarxeta 4: Racha (Estática neste exemplo) */}
        <Card noPadding className="p-4 bg-purple-50 border-purple-100">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-purple-600">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase">Racha</span>
            </div>
            <div className="text-2xl font-bold text-foreground">3 <span className="text-sm font-normal text-muted-foreground">días</span></div>
          </div>
        </Card>
      </div>

      {/* SECCIÓN PRINCIPAL: Gráficas e Análise */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-8">
          {/* Compoñente de Intelixencia Artificial */}
          <SmartAnalysis data={data} />

          {/* Lista de Actividade Recente */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Actividade Recente</CardTitle>
              <button className="text-sm text-primary font-medium">Ver Todo</button>
            </CardHeader>
            <div className="space-y-4">
              {data.exercises.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">Non hai exercicios recentes</div>
              ) : (
                // Mapeamos os 3 primeiros exercicios a elementos HTML
                data.exercises.slice(0, 3).map((ex) => (
                  <div key={ex.id} className="flex items-center justify-between p-3 bg-input/30 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-xl shadow-sm">
                        <Activity className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold">{ex.type}</div>
                        <div className="text-xs text-muted-foreground">{ex.date} • {ex.intensity}</div>
                      </div>
                    </div>
                    <div className="font-mono font-medium">{ex.duration}m</div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>

        {/* Gráfica de Peso */}
        <div className="space-y-6">
          <ProgressChart title="Tendencia de Peso" data={weightData} unit="kg" />
          <div className="p-4 bg-blue-50 rounded-3xl border border-blue-100 text-blue-800 text-sm">
            Consello Pro: A constancia é clave para mellores datos. Tenta pesarte sempre á mesma hora.
          </div>
        </div>
      </div>
    </div>
  );
}
