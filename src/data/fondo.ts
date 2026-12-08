/**
 * Fondo de la página pública. Rayado + luz de vidriera en tres tonos sin gris:
 * 'piedra' (va), 'limon', 'noche'. Otras: 'vidriera' (lo mismo en gris), 'gris' (el
 * plano del mockup), 'grafito', 'plano', 'foco', 'hueso'. Estilos en src/styles/global.css. Para mirar otra sin cambiar
 * nada: agregar ?fondo=hueso (por ejemplo) a la URL.
 */
export const FONDOS = ['piedra', 'limon', 'noche', 'vidriera', 'gris', 'grafito', 'plano', 'foco', 'hueso'] as const;
export type Fondo = (typeof FONDOS)[number];
export const FONDO: Fondo = 'piedra';
