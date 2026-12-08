-- Suma la columna del buscador por vehiculo a una base que ya existe.
-- Solo hace falta en bases creadas antes de este cambio (seed.sql ya la trae).
-- Correr UNA vez:  npm run migrar:local   /   npm run migrar:remote
ALTER TABLE baterias ADD COLUMN vehiculos TEXT NOT NULL DEFAULT '[]';
