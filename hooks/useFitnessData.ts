"use client";

/*
  HOOK PERSONALIZADO: useFitnessData
  ----------------------------------
  Este arquivo actúa como a nosa "Base de Datos" temporal.
  
  POR QUE USAMOS ISTO?
  Nunha aplicación real, usariamos unha API para falar cun servidor.
  Neste prototipo educativo, usamos "LocalStorage" para gardar os datos
  no propio navegador do usuario.

  CONCEPTOS CLAVE:
  - useState: Para gardar os datos na memoria mentres a app está aberta.
  - useEffect: Para ler os datos do disco duro (LocalStorage) ao iniciar.
  - useCallback: Para evitar que a función "saveData" se recree innecesariamente.
*/

import { useState, useEffect, useCallback } from "react";
import { AppData, ExerciseLog, BiometricLog, DietLog } from "@/types";

// Clave única para identificar os nosos datos no navegador
const STORAGE_KEY = "fitness_tracker_data_v1";

// Estado inicial baleiro (por se é a primeira vez que se abre a app)
const initialData: AppData = {
    exercises: [],
    biometrics: [],
    diet: [],
};

export function useFitnessData() {
    // 1. ESTADO: Aquí gardamos os datos actuais da aplicación
    const [data, setData] = useState<AppData>(initialData);

    // 2. ESTADO DE CARGA: Para saber se xa lemos os datos do disco
    const [isLoaded, setIsLoaded] = useState(false);

    // 3. EFECTO: Execútase unha soa vez cando a app se monta (abre)
    useEffect(() => {
        // Intentamos ler datos gardados anteriormente
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                // Se existen, convertémolos de Texto a Obxecto JavaScript (JSON.parse)
                setData(JSON.parse(stored));
            } catch (e) {
                console.error("Erro ao ler datos", e);
            }
        }
        // Marcamos que a carga rematou
        setIsLoaded(true);
    }, []);

    // 4. FUNCIÓN AUXILIAR: Para gardar cambios
    // Usamos useCallback para optimización
    const saveData = useCallback((newData: AppData) => {
        // Actualizamos o estado visual (React)
        setData(newData);
        // Actualizamos o disco duro (LocalStorage - só acepta texto, por iso JSON.stringify)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    }, []);

    // 5. ACCIÓNS PÚBLICAS: Funcións que os compoñentes poden usar

    // Engadir exercicio
    const addExercise = (log: Omit<ExerciseLog, "id">) => {
        // Creamos un ID único usando crypto (nativo do navegador)
        const newLog = { ...log, id: crypto.randomUUID() };
        // Gardamos o estado anterior (...data) + o novo exercicio
        saveData({
            ...data,
            exercises: [newLog, ...data.exercises],
        });
    };

    // Engadir rexistro corporal (peso)
    const addBiometric = (log: Omit<BiometricLog, "id">) => {
        const newLog = { ...log, id: crypto.randomUUID() };
        saveData({
            ...data,
            biometrics: [newLog, ...data.biometrics],
        });
    };

    // Engadir comida
    const addDiet = (log: Omit<DietLog, "id">) => {
        const newLog = { ...log, id: crypto.randomUUID() };
        saveData({
            ...data,
            diet: [newLog, ...data.diet],
        });
    };

    // Devolvemos todo o que os compoñentes necesitan
    return {
        data,
        isLoaded,
        addExercise,
        addBiometric,
        addDiet,
    };
}
