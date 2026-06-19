import { Hero } from '@/components/sections/Hero'
import { Concept } from '@/components/sections/Concept'
import { SignatureDish } from '@/components/sections/SignatureDish'
import { MenuSection } from '@/components/sections/MenuSection'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Concept />
      <SignatureDish />
      <MenuSection />
    </main>
  )
}
