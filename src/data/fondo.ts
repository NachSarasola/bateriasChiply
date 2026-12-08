/**
 * Fondo de la página pública. Va 'vidriera' (la elegida: rayado de 'grafito' sobre
 * la luz de 'foco'). Alternativas: 'gris' (el plano del mockup), 'grafito', 'plano',
 * 'foco', 'hueso'. Estilos en src/styles/global.css. Para mirar otra sin cambiar
 * nada: agregar ?fondo=hueso (por ejemplo) a la URL.
 */
export const FONDOS = ['vidriera', 'gris', 'grafito', 'plano', 'foco', 'hueso'] as const;
export type Fondo = (typeof FONDOS)[number];
export const FONDO: Fondo = 'vidriera';
