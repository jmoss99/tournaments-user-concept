import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { CategoryCards } from './components/CategoryCards'
import { Footer } from './components/Footer'

const DESIGN_WIDTH = 1920
const DESIGN_HEIGHT = 1080

function App() {
  const [scale, setScale] = useState(1)
  const [tournamentsOpen, setTournamentsOpen] = useState(false)
  const [inGameplay, setInGameplay] = useState(false)

  useEffect(() => {
    function updateScale() {
      const sw = window.innerWidth / DESIGN_WIDTH
      const sh = window.innerHeight / DESIGN_HEIGHT
      setScale(Math.min(sw, sh))
    }
    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [])

  return (
    <div
      className="w-screen h-screen overflow-hidden bg-black flex items-start justify-center"
    >
      <div
        style={{
          width: DESIGN_WIDTH,
          height: DESIGN_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
        }}
        className="flex flex-col items-start bg-[#f7f7f7] shrink-0"
      >
        {!inGameplay && <Header />}
        {!tournamentsOpen && <Hero />}

        <CategoryCards
          tournamentsOpen={tournamentsOpen}
          onOpenTournaments={() => setTournamentsOpen(true)}
          onCloseTournaments={() => setTournamentsOpen(false)}
          onGameplayChange={setInGameplay}
        />

        {!inGameplay && <Footer />}
      </div>
    </div>
  )
}

export default App
