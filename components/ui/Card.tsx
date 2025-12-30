import { cn } from "@/lib/utils";

/*
  COMPOÑENTE REUTILIZABLE: CARD (Tarxeta)
  ---------------------------------------
  En lugar de escribir `<div className="border rounded shadow...">` cen veces,
  creamos este compoñente "Card" e usámolo en toda a app.

  CONCEPTOS:
  - Props (Propiedades): Pasamos 'className' e 'children' para personalizar cada tarxeta.
  - CN (ClassNames): Unha utilidade para mesturar clases de Tailwind sen conflitos.
*/

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    noPadding?: boolean; // Unha opción extra para quitar o espaciado interno
}

export function Card({ className, children, noPadding = false, ...props }: CardProps) {
    return (
        <div
            className={cn(
                // Estilos base: Fondo branco, texto escuro, bordos moi redondeados (3xl), sombra suave
                "bg-card text-card-foreground rounded-3xl shadow-sm border border-border/50 overflow-hidden",

                // Condicional: Se 'noPadding' é falso (por defecto), engadimos padding de 6 unidades
                !noPadding && "p-6",

                // Se pasamos outras clases dende fóra, engadímolas aquí
                className
            )}
            {...props}
        >
            {/* Aquí vai o contido que poñamos dentro das etiquetas <Card>...</Card> */}
            {children}
        </div>
    );
}

// Sub-compoñente para a cabeceira da tarxeta (título)
export function CardHeader({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={cn("mb-4", className)} {...props}>{children}</div>;
}

// Sub-compoñente para o texto do título
export function CardTitle({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
    return <h3 className={cn("text-lg font-semibold tracking-tight", className)} {...props}>{children}</h3>;
}
