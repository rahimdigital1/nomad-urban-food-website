export interface MenuItem {
  name: string
  description: string
  price: string
}

export interface DrinkItem {
  name: string
  bottle?: string
  glass?: string
}

export const menuStarters: MenuItem[] = [
  { name: 'Nomad Croquets', description: 'Croquetas cremosas estilo NOMAD', price: '12€' },
  { name: 'Gyozas de Cerdo y Verduras', description: 'Con salsa teriyaki y de setas', price: '10.50€' },
  { name: 'Gyozas de Verduras', description: 'Con salsa de berenjena asada y miso', price: '10.50€' },
  { name: 'Taco Mexicano', description: 'Carne ibérica marinada, salsa picante, crema de aguacate y cebolla encurtida', price: '6€' },
  { name: 'Bao (2 uds.)', description: 'Costillas de cerdo con col lombarda en escabeche', price: '10.50€' },
  { name: 'Alitas Asiáticas', description: 'Alas de pollo con salsa picante asiática', price: '10€' },
  { name: 'Gambas Chili Garlic', description: 'Gambas salteadas en salsa de chili y ajo de la casa', price: '18.50€' },
  { name: 'Mejillones', description: 'Leche de coco, al amarillo y cilantro fresco', price: '17€' },
]

export const menuMains: MenuItem[] = [
  { name: 'Hamburguesa Black Angus', description: 'Black Angus y queso de cabra blanco con papitas fritas', price: '21€' },
  { name: 'Wok Gambas', description: 'Verduras y langostinos con salsa especial', price: '18€' },
  { name: 'Wok Ternera', description: 'Ternera, verduras y salsa especial de la casa', price: '17€' },
  { name: 'Wok Verduras', description: 'Verduras de temporada con salsa especial', price: '16€' },
]

export const menuDesserts: MenuItem[] = [
  { name: 'Tarta de Mascarpone y Choco Blanco', description: 'Con almendras', price: '6€' },
  { name: 'Brownie de Nutella y Pistacho', description: 'Casero, templado', price: '6€' },
]

export const menuDrinks: DrinkItem[] = [
  { name: 'San Millán Rioja', bottle: '12€', glass: '3.50€' },
  { name: 'Viña Pomal Crianza Rioja', bottle: '18€', glass: '4€' },
  { name: 'Austum Ribera', bottle: '25€', glass: '4.50€' },
  { name: 'Sangria Mar i Sol (Tinto)', bottle: '18€', glass: '4.50€' },
  { name: 'San Millán (Blanco)', bottle: '12€', glass: '3.50€' },
  { name: 'La Charla Verdejo', bottle: '22€', glass: '4€' },
  { name: 'Leiras Albariño', bottle: '30€' },
  { name: 'Axartell', bottle: '26€' },
  { name: 'Sangria Mar i Sol (Blanco)', bottle: '18€', glass: '4.50€' },
  { name: 'Clamor Rosado', bottle: '15€', glass: '3.50€' },
  { name: 'Codorniu Tradició Cava', bottle: '20€', glass: '4€' },
  { name: 'Parxet Cava', bottle: '24€', glass: '4€' },
]
