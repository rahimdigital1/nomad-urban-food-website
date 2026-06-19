export interface ReviewItem {
  id: string
  name: string
  rating: 5
  date: string
  text: string
}

export const reviews: ReviewItem[] = [
  {
    id: 'r1',
    name: 'Sebastian T. Relewicz',
    rating: 5,
    date: '2026-06-12',
    text: "We walked past this place a few times before finally discovering it — tucked away in one of the lively side streets, and absolutely worth finding.",
  },
  {
    id: 'r2',
    name: 'Daniel Garrett',
    rating: 5,
    date: '2026-06-18',
    text: "Tacos and Bao's were amazing, great new place to eat in Alcudia! Food: 5 | Service: 5 | Atmosphere: 5",
  },
  {
    id: 'r3',
    name: 'Gema Mora',
    rating: 5,
    date: '2026-06-12',
    text: "Definitely a place worth returning to every time we visit Alcudia. From the moment we arrived, the whole experience was outstanding. The quality and atmosphere are second to none.",
  },
  {
    id: 'r4',
    name: 'Francesc Duran',
    rating: 5,
    date: '2026-06-12',
    text: "Magnificent restaurant. High-quality, homemade food. Cozy atmosphere and excellent service.",
  },
  {
    id: 'r5',
    name: 'Stevie Peerenboom',
    rating: 5,
    date: '2026-06-12',
    text: "Small but mighty! Super friendly service, the food was really mega delicious! Just order everything — EVERYTHING!! Alcudia has a hidden gem.",
  },
  {
    id: 'r6',
    name: 'Llaut San Francisco',
    rating: 5,
    date: '2026-06-05',
    text: "Amazing food! If you want to try something different, this is the place! Food: 5 | Service: 5 | Atmosphere: 5",
  },
]
