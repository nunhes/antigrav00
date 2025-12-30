# Manual Didáctico: App de Seguimento Fitness

Benvido ao proxecto de **Fitness Web App**. Este documento explicará como está construída a aplicación para axudarche a entender os conceptos modernos de desenvolvemento web con React e Next.js.

## 1. Tecnoloxías Empregadas

- **Next.js (App Router)**: O framework principal. Usamos o "App Router" (`app/`) que é a forma máis moderna de crear rutas. Cada cartafol dentro de `app/` convértese nunha ruta URL.
  - Exemplo: `app/log/page.tsx` -> `misitio.com/log`
- **React Hooks**: Usamos funcións especiais que comezan por `use` para darlle "vida" á aplicación.
  - `useState`: Para gardar datos temporais (como o que escribes nun formulario).
  - `useEffect`: Para facer cousas cando a páxina carga (como ler datos gardados).
- **Tailwind CSS**: Unha forma de dar estilo sen escribir arquivos `.css` separados. Usamos clases como `p-4` (padding 4) ou `text-center`.
- **LocalStorage**: Unha pequena base de datos que vive no teu navegador. Usámola para que os teus datos non se perdan ao recargar.

## 2. Estrutura do Proxecto

```
/app
  layout.tsx      # O "esqueleto" común de todas as páxinas (Menú, Tipografía)
  page.tsx        # A páxina principal (Dashboard)
  globals.css     # Estilos globais e cores do tema
  /log
    page.tsx      # Páxina de rexistro de datos
  /hooks
    useFitnessData.ts  # O "cerebro" da aplicación. Xestiona toda a lóxica de datos.
  /components
    /ui           # Bloques de construción (Botóns, Tarxetas...)
```

## 3. Conceptos Clave Explicados

### O Hook Personalizado (`useFitnessData`)
Este arquivo é onde ocorre a maxia. En lugar de repetir o código de "gardar en localStorage" en todas as páxinas, escribímolo unha soa vez aquí.
- Cando usas `addExercise(...)`, o hook encárgase de actualizar a lista e gardala permanentemente.

### Renderizado: Servidor vs Cliente
Verás `"use client"` ao principio de moitos arquivos.
- **Por defecto**, Next.js intenta facer todo no servidor (máis rápido).
- **"use client"** dille a Next.js: "Esta parte necesita interactividade (clics, formularios, estado)", polo que debe executarse no navegador do usuario.

### Hidratación
Ás veces verás `useEffect` para poñer a data. Isto é porque o servidor non sabe a hora exacta do teu ordenador. Esperamos a que a páxina cargue no cliente (o teu PC) para poñer a data correcta e evitar erros.

---
*Este proxecto está deseñado para ser un punto de partida. Podes modificalo para engadir base de datos real, autenticación de usuarios ou máis gráficas.*
