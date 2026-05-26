import NavBar from '@/components/layout/NavBar'
import Footer from '@/components/layout/Footer'
import MobileStickyBar from '@/components/layout/MobileStickyBar'
import Hero from '@/components/sections/Hero'
import TrustBar from '@/components/sections/TrustBar'
import ProblemSection from '@/components/sections/ProblemSection'
import SolutionSection from '@/components/sections/SolutionSection'
import ProcessSection from '@/components/sections/ProcessSection'
import StatsSection from '@/components/sections/StatsSection'

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <TrustBar />
        <ProblemSection />
        <SolutionSection />
        <ProcessSection />
        <StatsSection />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}
