"use client";

/*
  PÁXINA DE PERFIL
  ----------------
  Unha páxina sinxela para xestionar a conta.
  
  CONCEPTOS:
  - LocalStorage API: Como borrar datos (removeItem).
  - Obxecto Window: Como recargar a páxina desde código (window.location.reload).
  - Confirmación: Uso de confirm() para evitar borrados accidentais.
*/

import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Label } from "@/components/ui/Label";
import { User, Settings, Trash2 } from "lucide-react";

export default function ProfilePage() {

    // FUNCION PARA BORRAR DATOS
    const handleReset = () => {
        // 1. Preguntamos ao usuario (seguridade)
        if (confirm("Estás seguro de que queres borrar todos os datos? Esta acción non se pode desfacer.")) {
            // 2. Borramos a clave específica do noso LocalStorage
            localStorage.removeItem("fitness_tracker_data_v1");
            // 3. Recargamos a páxina para que a app se reinicie dende cero (como se fose a primeira vez)
            window.location.reload();
        }
    };

    return (
        <div className="space-y-6">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-foreground">Perfil</h1>
                <p className="text-muted-foreground">Xestiona a túa conta</p>
            </header>

            {/* Tarxeta de Usuario (Estática para este PMV) */}
            <Card>
                <div className="flex items-center gap-4 p-6">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                        <User className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">Usuario Local</h2>
                        <p className="text-muted-foreground">Conta de Almacenamento Offline</p>
                    </div>
                </div>
            </Card>

            {/* Panel de Administración */}
            <Card className="p-6 space-y-6">
                <CardHeader className="px-0 pt-0">
                    <div className="flex items-center gap-2">
                        <Settings className="w-5 h-5 text-gray-500" />
                        <CardTitle>Xestión de Datos</CardTitle>
                    </div>
                </CardHeader>

                <div className="space-y-4">
                    <div>
                        <Label>Zona de Perigo</Label>
                        <p className="text-sm text-muted-foreground mb-3">
                            Borrar todos os exercicios, rexistros corporais e datos de dieta gardados neste dispositivo.
                        </p>
                        {/* Botón vermello para indicar perigo */}
                        <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700" onClick={handleReset}>
                            <Trash2 className="w-4 h-4 mr-2" />
                            Borrar Todos os Datos
                        </Button>
                    </div>
                </div>
            </Card>

            <div className="text-center text-xs text-muted-foreground mt-8">
                Fitness & Goals Tracker v1.0
            </div>
        </div>
    );
}
