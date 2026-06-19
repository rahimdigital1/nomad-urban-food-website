import { Hero } from '@/components/sections/Hero'
import { Concept } from '@/components/sections/Concept'
import { SignatureDish } from '@/components/sections/SignatureDish'
import { MenuSection } from '@/components/sections/MenuSection'
import { Gallery } from '@/components/sections/Gallery'
import { AtmosphereMoment } from '@/components/sections/AtmosphereMoment'
import { Reviews } from '@/components/sections/Reviews'
import { FindUs } from '@/components/sections/FindUs'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Concept />
      <SignatureDish />
      <MenuSection />
      <Gallery />
      <AtmosphereMoment />
      <Reviews />
      <FindUs />
    </main>
  )
}
