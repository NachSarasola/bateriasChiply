/// <reference path="../.astro/types.d.ts" />
import type { SiteConfig } from './data/config';

declare global {
  namespace App {
    interface Locals {
      /** Resuelto una vez por request en src/middleware.ts; ningun componente vuelve a tocar la base por esto. */
      config: SiteConfig;
      /** Sesion del panel, la pone src/middleware.ts si la cookie es valida. */
      admin?: boolean;
    }
  }
}

export {};
