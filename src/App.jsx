import { useState } from 'react'
import './App.css'
import './Game.css'

import bubbleWrapSound from './sounds/02_bubble_wrap_single_pop.wav'
import classicPopItSound from './sounds/03_classic_popit_single_pop.wav'

const createBubbles = (count) =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    popped: false,
  }))

function playSound(soundFile, volume = 0.65) {
  const audio = new Audio(soundFile)
  audio.volume = volume
  audio.play().catch(() => {
    // The browser may block sound until the user interacts with the page.
  })
}

function App() {
  const [playing, setPlaying] = useState(false)
  const [game, setGame] = useState('popit')
  const [popItBubbles, setPopItBubbles] = useState(() => createBubbles(24))
  const [wrapBubbles, setWrapBubbles] = useState(() => createBubbles(40))

  function popBubble(id) {
    if (game === 'popit') {
      const bubble = popItBubbles.find(item => item.id === id)
      if (!bubble || bubble.popped) return

      setPopItBubbles(current =>
        current.map(item =>
          item.id === id ? { ...item, popped: true } : item
        )
      )
      playSound(classicPopItSound)
    } else {
      const bubble = wrapBubbles.find(item => item.id === id)
      if (!bubble || bubble.popped) return

      setWrapBubbles(current =>
        current.map(item =>
          item.id === id ? { ...item, popped: true } : item
        )
      )
      playSound(bubbleWrapSound)
    }
  }

  function resetGame() {
    if (game === 'popit') {
      setPopItBubbles(createBubbles(24))
    } else {
      setWrapBubbles(createBubbles(40))
    }
  }

  function chooseGame(selectedGame) {
    setGame(selectedGame)
  }

  const activeBubbles = game === 'popit' ? popItBubbles : wrapBubbles
  const poppedCount = activeBubbles.filter(item => item.popped).length

  return (
    <main className="home-page">
      {!playing ? (
        <>
          <header className="top-bar">
            <div className="brand">
              <span className="brand-icon">🫧</span>
              <span>PopPop</span>
            </div>
            <span className="brand-tagline">your little happy place ♡</span>
          </header>

          <section className="hero">
            <div className="background-bubbles">
              <div className="bg-bubble bg-bubble-one"></div>
              <div className="bg-bubble bg-bubble-two"></div>
              <div className="bg-bubble bg-bubble-three"></div>
              <div className="bg-bubble bg-bubble-four"></div>
              <div className="bg-bubble bg-bubble-five"></div>
            </div>

            <div className="hero-content">
              <div className="hero-pill">A LITTLE MOMENT JUST FOR YOU</div>

              <h1>
                Hey there,
                <br />
                need a little <span>break?</span>
              </h1>

              <p className="hero-description">
                Take a deep breath, relax your mind
                <br />
                and let the popping begin!
              </p>

              <button className="play-button" onClick={() => setPlaying(true)}>
                Let's Pop! <span>♡</span>
              </button>

              <p className="little-note">
                breathe in · breathe out · let it go
              </p>
            </div>
          </section>

          <footer className="home-footer">
            made with love and a little bit of pink <span>♡</span>
          </footer>
        </>
      ) : (
        <section className="game-page">
          <header className="game-top">
            <button className="home-button" onClick={() => setPlaying(false)}>
              ← Home
            </button>
            <div className="game-logo">PopPop 🫧</div>
            <button className="reset-button" onClick={resetGame}>
              ↻ Reset
            </button>
          </header>

          <div className="game-heading">
            <h2>Your little stress-free zone</h2>
            <p>Choose your favourite way to pop!</p>
          </div>

          <div className="game-tabs">
            <button
              className={game === 'popit' ? 'game-tab active' : 'game-tab'}
              onClick={() => chooseGame('popit')}
            >
              🩷 Classic Pop-It
            </button>

            <button
              className={game === 'wrap' ? 'game-tab active' : 'game-tab'}
              onClick={() => chooseGame('wrap')}
            >
              🫧 Bubble Wrap
            </button>
          </div>

          <div className="game-info">
            <span>
              {game === 'popit' ? 'Pop every little bubble!' : 'Pop the bubble wrap!'}
            </span>
            <span>{poppedCount} / {activeBubbles.length} popped</span>
          </div>

          <div className={game === 'popit' ? 'popit-board' : 'wrap-board'}>
            {activeBubbles.map((bubble, index) => (
              <button
                key={bubble.id}
                className={[
                  'play-bubble',
                  game === 'popit' ? 'popit-bubble' : 'wrap-bubble',
                  `bubble-color-${index % 5}`,
                  bubble.popped ? 'is-popped' : '',
                ].join(' ')}
                onClick={() => popBubble(bubble.id)}
                disabled={bubble.popped}
                aria-label={bubble.popped ? 'Popped bubble' : 'Pop bubble'}
              />
            ))}
          </div>

          {poppedCount === activeBubbles.length && (
            <div className="game-complete">
              All popped! That was satisfying ♡
              <button onClick={resetGame}>Pop again</button>
            </div>
          )}

          <p className="game-footer">
            Take your time. Enjoy every little pop. ♡
          </p>
        </section>
      )}
    </main>
  )
}

export default App
