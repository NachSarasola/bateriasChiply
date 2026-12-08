/**
 * Fondo de la página pública. Opciones: 'gris' (el plano del mockup), 'grafito',
 * 'plano', 'foco', 'hueso'. Ver los estilos en src/styles/global.css. Para mirar
 * una sin cambiar nada: agregar ?fondo=hueso (por ejemplo) a la URL.
 */
export const FONDOS = ['gris', 'grafito', 'plano', 'foco', 'hueso'] as const;
export type Fondo = (typeof FONDOS)[number];
export const FONDO: Fondo = 'gris';
