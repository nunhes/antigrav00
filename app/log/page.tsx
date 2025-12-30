"use client";

/*
  PÁXINA DE REXISTRO (LOG PAGE)
  -----------------------------
  Esta páxina permite ao usuario introducir novos datos no sistema.
  
  POR QUE FUNCIONA ASÍ?
  1. Estado Local (useState): Necesitamos gardar o que o usuario escribe antes de darlle a "Gardar".
     Isto chámase "Formulario Controlado" (Controlled Component).
  2. Pestañas (Tabs): En lugar de facer 3 páxinas diferentes, usamos "Renderizado Condicional"
     para mostrar un formulario ou outro segundo a pestana activa. Isto fai a app máis rápida.
  3. Compoñentes UI: Usamos os nosos propios Inputs e Botóns para manter o deseño consistente.
*/

import { useState, useEffect } from "react";
// O noso "cerebro" para gardar datos
import { useFitnessData } from "@/hooks/useFitnessData";
// Compoñentes visuais reutilizables
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
// Iconas
import { Dumbbell, Scale, Apple } from "lucide-react";

// Definimos un tipo para as pestanas para evitar erros de escritura (TypeScript)
type LogType = "workout" | "body" | "food";

export default function LogPage() {
    // 1. OBTEMOS AS FUNCIÓNS PARA GARDAR
    // Destruturación: sacamos só as funcións que necesitamos do noso hook
    const { addExercise, addBiometric, addDiet } = useFitnessData();

    // 2. ESTADO DA INTERFACE (UI STATE)
    // Que pestana está vendo o usuario agora mesmo?
    const [activeTab, setActiveTab] = useState<LogType>("workout");
    // Mensaxe de éxito temporal
    const [success, setSuccess] = useState(false);
    // Data seleccionada. Inicializada baleira para evitar problemas de hidratación.
    const [date, setDate] = useState("");

    // EFECTO: DATA POR DEFECTO
    // Execútase só no cliente (navegador) para poñer a data de hoxe
    useEffect(() => {
        setDate(new Date().toISOString().split('T')[0]);
    }, []);

    // 3. ESTADO DOS FORMULARIOS (FORM STATE)
    // Temos un estado separado para cada tipo de rexistro.
    // Usamos obxectos para agrupar variables relacionadas.
    const [workout, setWorkout] = useState({ type: "", duration: "", intensity: "Medium" });
    const [body, setBody] = useState({ weight: "", bodyFat: "" });
    const [food, setFood] = useState({ calories: "", protein: "", carbs: "", fats: "" });

    // 4. MANEXADOR DE ENVÍO (HANDLE SUBMIT)
    // Esta función execútase cando o usuario pulsa "Save Entry"
    const handleSubmit = (e: React.FormEvent) => {
        // IMPORTANTE: Evitamos que a páxina se recargue (comportamento por defecto dos formularios HTML)
        e.preventDefault();
        setSuccess(false);

        // LÓXICA CONDICIONAL: Dependendo da pestana activa, chamamos a unha función diferente
        if (activeTab === "workout") {
            addExercise({
                date,
                type: workout.type,
                duration: Number(workout.duration), // Convertemos texto a número
                intensity: workout.intensity as any, // "Casteamos" o tipo para que coincida co esperado
            });
            // Limpamos o formulario despois de gardar
            setWorkout({ type: "", duration: "", intensity: "Medium" });
        } else if (activeTab === "body") {
            addBiometric({
                date,
                weight: Number(body.weight),
                bodyFat: body.bodyFat ? Number(body.bodyFat) : undefined, // Opcional: undefined se está baleiro
            });
            setBody({ weight: "", bodyFat: "" });
        } else if (activeTab === "food") {
            addDiet({
                date,
                calories: Number(food.calories),
                protein: food.protein ? Number(food.protein) : undefined,
                carbs: food.carbs ? Number(food.carbs) : undefined,
                fats: food.fats ? Number(food.fats) : undefined,
            });
            setFood({ calories: "", protein: "", carbs: "", fats: "" });
        }

        // Mostramos a mensaxe de éxito e programamos que desapareza en 3 segundos
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
    };

    return (
        <div className="space-y-6">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-foreground">Rexistrar Actividade</h1>
                <p className="text-muted-foreground">Segue o teu progreso diario</p>
            </header>

            {/* NAVIGACIÓN DE PESTAÑAS (TABS) */}
            <div className="flex p-1 bg-input/50 rounded-2xl gap-1">
                {/* 
                   TRUCO PRO: Mapeado de Arrays
                   En lugar de escribir o código do botón 3 veces, creamos unha lista (array)
                   de opcións e a percorremos con .map(). Isto fai o código máis limpo e fácil de manter.
                */}
                {[
                    { id: "workout", label: "Exercício", icon: Dumbbell },
                    { id: "body", label: "Corpo", icon: Scale },
                    { id: "food", label: "Dieta", icon: Apple }
                ].map((tab) => (
                    <button
                        key={tab.id}
                        // Ao facer clic, actualizamos o estado 'activeTab'
                        onClick={() => setActiveTab(tab.id as LogType)}
                        className={cn(
                            "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all duration-200",
                            // Clase condicional: Se esta pestana é a activa, dámostle estilo branco e sombra
                            activeTab === tab.id
                                ? "bg-white shadow-sm text-primary"
                                : "text-muted-foreground hover:bg-white/50"
                        )}
                    >
                        <tab.icon className="w-4 h-4" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* FORMULARIO */}
            <Card className="border-none shadow-lg bg-white/80 backdrop-blur">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Campo común: DATA */}
                    <div>
                        <Label>Data</Label>
                        {/* INPUT CONTROLADO: O valor ven do estado 'date' e o cambio actualiza 'setDate' */}
                        <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                    </div>

                    {/* 
                       RENDERIZADO CONDICIONAL
                       Só mostramos estes campos se activeTab é "workout"
                    */}
                    {activeTab === "workout" && (
                        <>
                            <div>
                                <Label>Tipo de Exercicio</Label>
                                <Input
                                    placeholder="ex. Correr, Pesas"
                                    value={workout.type}
                                    // Truco: ...workout mantén os valores antigos, só cambiamos 'type'
                                    onChange={e => setWorkout({ ...workout, type: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <Label>Duración (minutos)</Label>
                                <Input
                                    type="number"
                                    placeholder="30"
                                    value={workout.duration}
                                    onChange={e => setWorkout({ ...workout, duration: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <Label>Intensidade</Label>
                                <select
                                    className="flex h-11 w-full rounded-xl border border-input bg-input px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    value={workout.intensity}
                                    onChange={e => setWorkout({ ...workout, intensity: e.target.value })}
                                >
                                    <option value="Low">Baixa</option>
                                    <option value="Medium">Media</option>
                                    <option value="High">Alta</option>
                                </select>
                            </div>
                        </>
                    )}

                    {/* Campos para Corpo */}
                    {activeTab === "body" && (
                        <>
                            <div>
                                <Label>Peso (kg)</Label>
                                <Input
                                    type="number"
                                    step="0.1"
                                    placeholder="70.5"
                                    value={body.weight}
                                    onChange={e => setBody({ ...body, weight: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <Label>% Graxa Corporal (Opcional)</Label>
                                <Input
                                    type="number"
                                    step="0.1"
                                    placeholder="15"
                                    value={body.bodyFat}
                                    onChange={e => setBody({ ...body, bodyFat: e.target.value })}
                                />
                            </div>
                        </>
                    )}

                    {/* Campos para Dieta */}
                    {activeTab === "food" && (
                        <>
                            <div>
                                <Label>Calorías</Label>
                                <Input
                                    type="number"
                                    placeholder="2000"
                                    value={food.calories}
                                    onChange={e => setFood({ ...food, calories: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <Label>Proteínas (g)</Label>
                                    <Input type="number" placeholder="150" value={food.protein} onChange={e => setFood({ ...food, protein: e.target.value })} />
                                </div>
                                <div>
                                    <Label>Carbohidratos (g)</Label>
                                    <Input type="number" placeholder="200" value={food.carbs} onChange={e => setFood({ ...food, carbs: e.target.value })} />
                                </div>
                                <div>
                                    <Label>Graxas (g)</Label>
                                    <Input type="number" placeholder="60" value={food.fats} onChange={e => setFood({ ...food, fats: e.target.value })} />
                                </div>
                            </div>
                        </>
                    )}

                    <Button type="submit" className="w-full h-12 text-lg" variant="secondary">
                        Gardar Rexistro
                    </Button>

                    {/* MENSAXE DE FEEDBACK: Só aparece cando 'success' é true */}
                    {success && (
                        <div className="p-3 bg-success/20 text-teal-800 rounded-xl text-center font-medium animate-in fade-in slide-in-from-bottom-2">
                            Éxito! Rexistro gardado.
                        </div>
                    )}
                </form>
            </Card>
        </div>
    );
}
