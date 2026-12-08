/**
 * Sugerencias para el panel al cargar vehículos compatibles: marcas y modelos más
 * vendidos en Argentina. Solo sirve para autocompletar (menos tipeo y menos
 * "Volkswagen" vs "VW" duplicados); el buscador público se arma con lo que Chiply
 * cargó de verdad, no con esta lista. Se le suman los que ya estén en la base.
 */
export const MODELOS_SUGERIDOS: Record<string, string[]> = {
  Chevrolet: ['Onix', 'Prisma', 'Cruze', 'Tracker', 'S10', 'Spin', 'Corsa', 'Classic', 'Agile', 'Celta', 'Aveo', 'Montana', 'Equinox', 'Trailblazer'],
  Citroën: ['C3', 'C4', 'C4 Cactus', 'Berlingo', 'C3 Aircross', 'C4 Lounge', 'C-Elysée', 'Xsara Picasso'],
  Fiat: ['Cronos', 'Argo', 'Mobi', 'Toro', 'Strada', 'Palio', 'Siena', 'Uno', 'Fiorino', 'Pulse', 'Fastback', 'Punto', 'Ducato', 'Grand Siena', 'Idea'],
  Ford: ['Ranger', 'EcoSport', 'Ka', 'Fiesta', 'Focus', 'Territory', 'Maverick', 'Kuga', 'Mondeo', 'Transit', 'F-100', 'Bronco Sport'],
  Honda: ['Civic', 'City', 'Fit', 'HR-V', 'CR-V', 'WR-V', 'CG 150 Titan', 'Wave 110', 'XR 150', 'XR 250 Tornado', 'CB 190'],
  Hyundai: ['Tucson', 'Creta', 'HB20', 'i10', 'Santa Fe', 'H-1'],
  Iveco: ['Daily', 'Tector', 'Stralis', 'Cursor'],
  Jeep: ['Renegade', 'Compass', 'Commander', 'Cherokee', 'Grand Cherokee', 'Wrangler'],
  Kia: ['Sportage', 'Cerato', 'Rio', 'Picanto', 'Sorento', 'Seltos'],
  'Mercedes-Benz': ['Sprinter', 'Clase A', 'Clase C', 'Vito', 'Accelo', 'Atego', 'Axor', 'Actros'],
  Nissan: ['Frontier', 'Kicks', 'Versa', 'Sentra', 'March', 'Note', 'X-Trail', 'Tiida'],
  Peugeot: ['208', '2008', '308', '3008', '408', '206', '207', '307', 'Partner', 'Expert', 'Boxer'],
  Renault: ['Sandero', 'Logan', 'Stepway', 'Kwid', 'Duster', 'Captur', 'Kangoo', 'Alaskan', 'Oroch', 'Clio', 'Fluence', 'Megane', 'Master', 'Symbol'],
  Ram: ['1500', '2500', 'Rampage'],
  Scania: ['Serie P', 'Serie G', 'Serie R'],
  Suzuki: ['Swift', 'Vitara', 'Jimny', 'Fun'],
  Toyota: ['Hilux', 'Corolla', 'Corolla Cross', 'Etios', 'Yaris', 'SW4', 'RAV4', 'Hiace', 'Land Cruiser'],
  Volkswagen: ['Gol', 'Gol Trend', 'Polo', 'Virtus', 'Amarok', 'T-Cross', 'Taos', 'Nivus', 'Vento', 'Suran', 'Fox', 'Up', 'Saveiro', 'Bora', 'Tiguan', 'Voyage', 'Golf'],
  // Motos y maquinaria: las que más pasan por el local.
  'John Deere': ['5075E', '5090E', '6110J', '6125J'],
  'Massey Ferguson': ['MF 290', 'MF 4275', 'MF 4283', 'MF 4292'],
  Yamaha: ['YBR 125', 'FZ', 'XTZ 125', 'XTZ 250', 'Crypton'],
  Motomel: ['Blitz 110', 'S2 150', 'Skua 150', 'CG 150'],
};

export const CILINDRADAS_SUGERIDAS = [
  '1.0', '1.2', '1.3', '1.4', '1.5', '1.6', '1.8', '2.0', '2.2', '2.4', '2.5', '2.7', '2.8', '3.0', '3.2',
  'Nafta', 'Diésel', '110 cc', '125 cc', '150 cc', '250 cc',
];
