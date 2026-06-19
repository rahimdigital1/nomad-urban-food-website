export const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Nomad Urban Food Restaurante',
  description:
    'Asian-Latin fusion street food restaurant in Puerto de Alcudia, Mallorca. Gyozas, tacos, bao, woks, and signature cocktails.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Carrer dels Mariners, 11',
    addressLocality: 'Alcúdia',
    postalCode: '07400',
    addressRegion: 'Illes Balears',
    addressCountry: 'ES',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 39.841901,
    longitude: 3.1313318,
  },
  telephone: '+34971964547',
  email: 'nomadurbanfood@gmail.com',
  sameAs: ['https://www.instagram.com/nomadurbanfood'],
  servesCuisine: ['Asian', 'Latin American', 'Fusion'],
  priceRange: '€€',
  openingHours: ['Mo-We 16:00-24:00', 'Fr-Su 16:00-24:00'],
}
