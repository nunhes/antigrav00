"use client";

/*
  COMPOÑENTE DE NAVEGACIÓN
  ------------------------
  Este compoñente encárgase de mostrar o menú para moverse pola app.
  
  DESEÑO RESPONSIVO (RESPONSIVE DESIGN):
  Unha das partes máis importantes dunha web moderna é que se vexa ben
  tanto en móbil como en ordenador. Aquí usamos unha técnica común:
  1. No móbil: Mostramos unha barra inferior fixa ("bottom-0").
  2. No PC: Mostramos unha barra lateral fixa ("flex-col w-64").
  
  Usamos clases de Tailwind como 'md:hidden' (ocultar en pantallas medianas/grandes)
  e 'hidden md:flex' (ocultar en móbiles, mostrar en PC).
*/

import { Home, LineChart, PlusCircle, User, Activity } from "lucide-react";
import Link from "next/link";
// usePathname: Un hook que nos di en que URL estamos agora. Útil para resaltar o botón activo.
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

// Definimos os elementos do menú unha vez para non repetir código
const navItems = [
    { label: "Inicio", href: "/", icon: Home },
    { label: "Análise", href: "/analytics", icon: LineChart },
    { label: "Rexistrar", href: "/log", icon: PlusCircle, highlight: true }, // 'highlight' para facelo destacar
    { label: "Actividade", href: "/activity", icon: Activity },
    { label: "Perfil", href: "/profile", icon: User },
];

export function Navigation() {
    const pathname = usePathname();

    return (
        <>
            {/* 
         BARRA DE NAVEGACIÓN MÓBIL 
         - fixed bottom-0: Pegada abaixo
         - md:hidden: Desaparece se a pantalla é mediana ou grande (Desktop)
      */}
            <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border md:hidden pb-safe">
                <div className="flex justify-around items-center h-16 px-2">
                    {navItems.map((item) => {
                        // Comprobamos se esta é a páxina actual
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex flex-col items-center justify-center w-full h-full space-y-1",
                                    // Cambio de cor: rosa se activo, gris se inactivo
                                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {/* LÓXICA ESPECIAL: Se é o botón de "highlight" (Rexistrar), poñémoslle un estilo flotante chulo */}
                                {item.highlight ? (
                                    <div className="bg-primary text-primary-foreground p-3 rounded-full -mt-8 shadow-lg border-4 border-background">
                                        <item.icon className="w-6 h-6" />
                                    </div>
                                ) : (
                                    <item.icon className="w-6 h-6" />
                                )}
                                {/* Ocultamos o texto do botón central para que quede máis limpo */}
                                {!item.highlight && <span className="text-[10px] font-medium">{item.label}</span>}
                            </Link>
                        );
                    })}
                </div>
            </nav>

            {/* 
         BARRA LATERAL (SIDEBAR) PARA ESCRITORIO
         - hidden: Oculto por defecto (móbiles)
         - md:flex: Aparace en pantallas medianas
         - fixed inset-y-0: Ocupa toda a altura da pantalla
      */}
            <nav className="hidden md:flex flex-col w-64 fixed inset-y-0 left-0 border-r border-border bg-card p-4">
                {/* LOGOTIPO */}
                <div className="flex items-center gap-2 mb-8 px-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <Activity className="text-white w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">FitTrack</span>
                </div>

                {/* LISTA DE ENLACES */}
                <div className="space-y-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium",
                                    // Estilo condicional: fondo suave rosa se activo
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:bg-input hover:text-foreground"
                                )}
                            >
                                <item.icon className="w-5 h-5" />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </>
    );
}
