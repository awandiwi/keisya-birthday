import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Sparkles, Star, Wind, Cake, ArrowLeft, ArrowRight, Volume2, VolumeX } from 'lucide-react'
import './App.css'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState('welcome')
  const [candlesLit, setCandlesLit] = useState(true)
  const [activePhoto, setActivePhoto] = useState(0)
  const [letterOpen, setLetterOpen] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800)
    return () => clearTimeout(timer)
  }, [])

  function blowCandles() {
    setCandlesLit(false)
  }

  function startSurprise() {
    setPage('cake')
    const audio = audioRef.current
    if (audio) {
      audio.play()
        .then(() => setMusicPlaying(true))
        .catch(() => setMusicPlaying(false))
    }
  }


  return (
    <main className="birthday-app">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.section
            className="loading-screen"
            key="loading"
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="loading-bow"
              animate={{ y: [0, -10, 0], rotate: [-5, 5, -5] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              🎀
            </motion.div>
            <motion.div
              className="loading-sparkle"
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            >
              ✧
            </motion.div>
            <h2>Something lovely is coming...</h2>
            <p>Menyiapkan kejutan kecil untuk Keisya ♡</p>
            <div className="loading-track">
              <motion.div
                className="loading-progress"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.5, ease: 'easeInOut' }}
              />
            </div>
            <span className="loading-caption">PLEASE WAIT A LITTLE</span>
          </motion.section>
        ) : page === 'welcome' ? (
          <motion.section
            className="welcome-screen"
            key="welcome"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="top-decoration">✧　🎀　✧</div>

            <motion.div
              className="welcome-card"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <span className="eyebrow">A LITTLE SURPRISE FOR YOU</span>
              <div className="tiny-flower">✿</div>
              <h1>Happy Birthday</h1>
              <h2>Keisya Alivia Wibowo</h2>
              <div className="ornament"><span /> ♡ <span /></div>
              <p className="welcome-message">
                Semoga hari spesialmu dipenuhi kebahagiaan,
                tawa, dan hal-hal indah yang selalu kamu impikan.
              </p>

              <motion.button
                className="surprise-button"
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.96 }}
                onClick={startSurprise}
              >
                Open Your Surprise
                <Sparkles size={17} />
              </motion.button>
            </motion.div>

            <div className="bottom-decoration">
              <span>✧</span>
              Made with love for Keisya
              <Heart size={13} fill="currentColor" />
              <span>✧</span>
            </div>

            <Star className="floating-star star-one" />
            <Star className="floating-star star-two" />
            <Sparkles className="floating-star star-three" />
          </motion.section>
        ) : page === 'cake' ? (
          <motion.section
            className="cake-screen"
            key="cake"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.8 }}
          >
            <div className="cake-heading">
              <span className="eyebrow">A LITTLE WISH FOR YOU</span>
              <h1>Make a Wish, Keisya!</h1>
              <p>Hari spesialmu akhirnya tiba ♡</p>
            </div>

            <div className="cake-stage">
              <motion.div
                className="cake-decoration cake-star-a"
                animate={{ y: [0, -12, 0], rotate: [0, 12, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >✧</motion.div>
              <motion.div
                className="cake-decoration cake-star-b"
                animate={{ y: [0, 10, 0], rotate: [0, -12, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
              >♡</motion.div>

              <div className="candles">
                {[1, 8].map((number, index) => (
                  <motion.div
                    className="candle"
                    key={number}
                    initial={{ y: 35, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 + index * 0.2, duration: 0.7 }}
                  >
                    {candlesLit && (
                      <motion.span
                        className="flame"
                        animate={{
                          scale: [1, 1.12, 0.92, 1],
                          rotate: [-4, 5, -3, 0]
                        }}
                        transition={{ duration: 0.7, repeat: Infinity }}
                      />
                    )}
                    <span className="candle-number">{number}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="cake-top"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.35, type: 'spring', stiffness: 120 }}
              >
                <div className="cake-cream">
                  <span className="berry berry-one" />
                  <span className="berry berry-two" />
                  <span className="berry berry-three" />
                  <span className="cream-dot dot-one" />
                  <span className="cream-dot dot-two" />
                  <span className="cream-dot dot-three" />
                </div>
                <div className="cake-drip" />
              </motion.div>

              <div className="cake-bottom">
                <span className="cake-ribbon">♡</span>
              </div>
              <div className="cake-plate" />
            </div>

            <AnimatePresence mode="wait">
              {candlesLit ? (
                <motion.div
                  className="cake-instruction"
                  key="lit"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                >
                  <p>Pejamkan mata, buat permohonan, lalu tiup lilinnya!</p>
                  <motion.button
                    className="blow-button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={blowCandles}
                  >
                    <Wind size={19} />
                    Tiup Lilin
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  className="cake-instruction wish-complete"
                  key="complete"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <Sparkles size={23} />
                  <h2>Wish Made! ♡</h2>
                  <p>Semoga semua harapan Keisya menjadi nyata.</p>
                  <span className="wish-hearts">♡　✧　♡</span>
                  <p className="next-hint">Ada beberapa kenangan indah untuk dilihat...</p>
                  <motion.button
                    className="blow-button"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setPage('gallery')}
                  >
                    Lihat Kenangan <Heart size={16} />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="cake-footer">
              <Cake size={15} />
              Made with love, especially for Keisya
              <Heart size={13} fill="currentColor" />
            </div>
          </motion.section>
        ) : page === 'gallery' ? (
          <motion.section
            className="gallery-screen"
            key="gallery"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.7 }}
          >
            <header className="gallery-header">
              <span className="eyebrow">A COLLECTION OF MEMORIES</span>
              <h1>Keisya’s Gallery</h1>
              <p>5 memories, 1 amazing girl ♡</p>
            </header>

            <div className="gallery-card">
              <div className="gallery-photo-area">
                <AnimatePresence mode="wait">
                  <motion.div
                    className="gallery-photo-frame"
                    key={activePhoto}
                    initial={{ opacity: 0, scale: 0.88, y: 22 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, y: -12 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <img
                      src={`/photos/photo-${activePhoto + 1}.jpg`}
                      alt={`Kenangan Keisya ${activePhoto + 1}`}
                    />
                  </motion.div>
                </AnimatePresence>
                <span className="photo-number">
                  {String(activePhoto + 1).padStart(2, '0')} / 05
                </span>
              </div>

              <div className="gallery-caption">
                <span className="eyebrow">
                  {activePhoto === 0 ? 'ONCE UPON A TIME' : 'A BEAUTIFUL MEMORY'}
                </span>
                <h2>
                  {activePhoto === 0 ? 'Little Keisya' : [
                    '', 'Growing beautifully', 'Sweet memories',
                    'A lovely moment', 'Forever memorable'
                  ][activePhoto]}
                </h2>
                <p>
                  {activePhoto === 0
                    ? 'Setiap cerita indah selalu punya awal. ♡'
                    : 'Satu lagi kenangan indah yang layak disimpan.'}
                </p>
              </div>

              <div className="gallery-controls">
                <motion.button
                  whileTap={{ scale: 0.86 }}
                  aria-label="Foto sebelumnya"
                  disabled={activePhoto === 0}
                  onClick={() => setActivePhoto(value => value - 1)}
                >
                  <ArrowLeft size={19} />
                </motion.button>
                <span>{activePhoto + 1} — 5</span>
                <motion.button
                  whileTap={{ scale: 0.86 }}
                  aria-label="Foto berikutnya"
                  disabled={activePhoto === 4}
                  onClick={() => setActivePhoto(value => value + 1)}
                >
                  <ArrowRight size={19} />
                </motion.button>
              </div>
            </div>

            <div className="gallery-thumbnails">
              {[0, 1, 2, 3, 4].map(index => (
                <motion.button
                  key={index}
                  className={`gallery-thumbnail ${activePhoto === index ? 'active' : ''}`}
                  whileTap={{ scale: 0.88, y: 2 }}
                  whileHover={{ y: -4 }}
                  onClick={() => setActivePhoto(index)}
                  aria-label={`Buka foto ${index + 1}`}
                  aria-pressed={activePhoto === index}
                >
                  <img
                    src={`/photos/photo-${index + 1}.jpg`}
                    alt={`Thumbnail kenangan ${index + 1}`}
                  />
                </motion.button>
              ))}
            </div>

            <motion.button
              className="letter-entry-button"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => { setLetterOpen(false); setPage('letter') }}
            >
              Ada Surat Untukmu <Heart size={16} />
            </motion.button>

            <footer className="gallery-footer">
              Made with love for Keisya <Heart size={13} fill="currentColor" />
            </footer>
          </motion.section>
        ) : page === 'letter' ? (
          <motion.section
            className="letter-screen"
            key="letter"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.7 }}
          >
            <header className="letter-heading">
              <span className="eyebrow">A LITTLE LETTER FOR YOU</span>
              <h1>One Last Surprise</h1>
              <p>Ada sesuatu yang ingin disampaikan ♡</p>
            </header>

            <div className="envelope-scene">
              {letterOpen && (
                <motion.article
                  className="letter-paper"
                  initial={{ opacity: 0, y: 65, scale: 0.88 }}
                  animate={{ opacity: 1, y: -72, scale: 1 }}
                  transition={{ duration: 0.85, delay: 0.25 }}
                >
                  <div className="paper-flower">✿</div>
                  <span className="eyebrow">A LETTER FROM THE HEART</span>
                  <h2>Untuk Keisya ♡</h2>
                  <div className="paper-divider">✧　♡　✧</div>
                  <p>Selamat ulang tahun, Keisya!</p>
                  <p>Semoga di usia yang baru ini, hari-harimu dipenuhi hal-hal baik. Semoga setiap langkah membawamu pada pengalaman indah, setiap impian menemukan jalannya, dan kamu selalu punya alasan untuk tersenyum.</p>
                  <p>Teruslah menjadi dirimu sendiri, nikmati setiap proses, dan jangan lupa bahwa banyak hal baik masih menantimu di depan.</p>
                  <p>Semoga tahun ini menjadi salah satu bab paling indah dalam ceritamu.</p>
                  <p className="letter-signature">With warm wishes ♡</p>
                </motion.article>
              )}

              <motion.button
                className={`envelope-button ${letterOpen ? 'is-open' : ''}`}
                onClick={() => setLetterOpen(value => !value)}
                whileTap={{ scale: 0.97 }}
                aria-label={letterOpen ? 'Tutup amplop' : 'Buka amplop'}
              >
                <div className="envelope-back" />
                <div className="envelope-pocket" />
                <motion.div
                  className="envelope-flap"
                  animate={{ rotateX: letterOpen ? 180 : 0 }}
                  transition={{ duration: 0.75 }}
                />
                <span className="envelope-seal">♡</span>
                <span className="envelope-bow">🎀</span>
              </motion.button>
            </div>

            {!letterOpen ? (
              <p className="envelope-hint">Ketuk amplop untuk membuka surat ♡</p>
            ) : (
              <motion.div
                className="letter-actions"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <p>Semoga pesan kecil ini membuat harimu lebih istimewa.</p>
                <motion.button
                  className="letter-next-button"
                  whileHover={{ y: -3, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setPage('closing')}
                >
                  Lanjut <Heart size={16} />
                </motion.button>
              </motion.div>
            )}
          </motion.section>
        ) : (
          <motion.section
            className="closing-screen"
            key="closing"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
          >
            <div className="confetti-layer" aria-hidden="true">
              {Array.from({ length: 38 }, (_, index) => (
                <span
                  key={index}
                  className="confetti-piece"
                  style={{
                    '--x': `${(index * 37) % 100}%`,
                    '--w': `${5 + (index % 4) * 2}px`,
                    '--h': `${8 + (index % 3) * 3}px`,
                    '--c': ['#e8a9ba', '#d8c3e8', '#f2d7a5', '#f5cbd5', '#c9d9e9'][index % 5],
                    '--duration': `${5 + (index % 5)}s`,
                    '--delay': `${-(index % 8)}s`,
                    '--drift': `${(index % 2 ? 1 : -1) * (25 + index % 60)}px`
                  }}
                />
              ))}
            </div>
            <motion.div
              className="closing-bow"
              animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
              transition={{ duration: 3, repeat: Infinity }}
            >🎀</motion.div>
            <span className="eyebrow">THE END OF THIS LITTLE SURPRISE</span>
            <h1>Once Again,<br />Happy Birthday!</h1>
            <p>Terima kasih sudah membuka kejutan kecil ini, Keisya.</p>
            <p>Semoga kebahagiaan selalu menemukan jalan untuk datang kepadamu. ♡</p>
            <div className="closing-ornament">✧　♡　✧</div>
            <span className="closing-signature">Made with love, just for you</span>
          </motion.section>
        )}
      </AnimatePresence>

      <audio
        ref={audioRef}
        src="/music/birthday-keisya.mp3"
        loop
        preload="auto"
        onPlay={() => setMusicPlaying(true)}
      />


    </main>
  )
}
