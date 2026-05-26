import NavBar from '@/components/layout/NavBar'
import Footer from '@/components/layout/Footer'
import MobileStickyBar from '@/components/layout/MobileStickyBar'
import ChatWidget from '@/components/chatbot/ChatWidget'
import Hero from '@/components/sections/Hero'
import TrustBar from '@/components/sections/TrustBar'
import ProblemSection from '@/components/sections/ProblemSection'
import SolutionSection from '@/components/sections/SolutionSection'
import BeforeAfter from '@/components/sections/BeforeAfter'
import ProcessSection from '@/components/sections/ProcessSection'
import StatsSection from '@/components/sections/StatsSection'
import WhyUsSection from '@/components/sections/WhyUsSection'
import GallerySection from '@/components/sections/GallerySection'
import FAQSection from '@/components/sections/FAQSection'
import ContactSection from '@/components/sections/ContactSection'
import SectionReveal from '@/components/ui/SectionReveal'

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <SectionReveal><TrustBar /></SectionReveal>
        <SectionReveal><ProblemSection /></SectionReveal>
        <SectionReveal><SolutionSection /></SectionReveal>
        <SectionReveal><BeforeAfter /></SectionReveal>
        <SectionReveal><ProcessSection /></SectionReveal>
        <SectionReveal><StatsSection /></SectionReveal>
        <SectionReveal><WhyUsSection /></SectionReveal>
        <SectionReveal><GallerySection /></SectionReveal>
        <SectionReveal><FAQSection /></SectionReveal>
        <SectionReveal><ContactSection /></SectionReveal>
      </main>
      <Footer />
      <MobileStickyBar />
      <ChatWidget />
    </>
  )
}
