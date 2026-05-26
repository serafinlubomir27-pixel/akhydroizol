import NavBar from '@/components/layout/NavBar'
import Footer from '@/components/layout/Footer'
import MobileStickyBar from '@/components/layout/MobileStickyBar'

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        {/* Sekcie sa pridajú vo Fáze 2 */}
        <div className="min-h-screen flex items-center justify-center text-white/40">
          Fáza 1 hotová — sekcie prídu vo Fáze 2
        </div>
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}
