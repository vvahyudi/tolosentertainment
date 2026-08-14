import { useState } from 'react'
import backstageArtist from './assets/backstage-artist.webp'
import crowdEvent from './assets/crowd-event.webp'
import djSet from './assets/dj-set.webp'
import heroStage from './assets/hero-stage.webp'
import EventLanding from './pages/EventLanding'

const INSTAGRAM_URL = 'https://www.instagram.com/tolos_entertainment/'

type AgendaItem = {
  date: string
  title: string
  description: string
  venue: string
  image?: string
  alt?: string
  className: string
}

type CollectiveGroup = {
  title: string
  summary: string
}

const agenda: AgendaItem[] = [
  {
    date: '14 SEP 2026',
    title: 'Afterglow',
    description: 'House, disco, dan ruang untuk bergerak tanpa tergesa.',
    venue: 'M Bloc Space',
    image: crowdEvent,
    alt: 'Kerumunan penonton menikmati pertunjukan musik malam hari',
    className: 'agenda-item agenda-item--main',
  },
  {
    date: '28 SEP 2026',
    title: 'Keras Kepala',
    description: 'Sesi live alternatif dengan volume yang tepat.',
    venue: 'The H Club',
    image: djSet,
    alt: 'DJ tampil di depan mixer saat pertunjukan malam',
    className: 'agenda-item agenda-item--side',
  },
  {
    date: '12 OKT 2026',
    title: 'Signal',
    description: 'Malam elektronik yang dibangun pelan, lalu meledak bersama.',
    venue: 'Kura Kura, Bali',
    className: 'agenda-item agenda-item--note',
  },
]

const collective: CollectiveGroup[] = [
  {
    title: 'Music direction',
    summary: 'Kurasi yang peka pada ruang, momen, dan orang yang hadir di dalamnya.',
  },
  {
    title: 'Creative production',
    summary: 'Dari ide pertama sampai lampu terakhir, produksi dijaga tetap terasa manusia.',
  },
  {
    title: 'Visual culture',
    summary: 'Visual yang memberi acara karakter, bukan sekadar latar yang cantik.',
  },
  {
    title: 'Community',
    summary: 'Kami membuat alasan baru untuk bertemu dan pulang dengan cerita yang sama.',
  },
]

function HomeLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark',
  )
  const [activeCollective, setActiveCollective] = useState(0)

  const activeGroup = collective[activeCollective]

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <div className={`site theme-${theme}`}>
      <a className="skip-link" href="#utama">
        Lewati navigasi
      </a>

      <header className="site-header">
        <a className="wordmark" href="#utama" aria-label="TOLOS Entertainment, kembali ke atas">
          <span>TOLOS</span>
          <span>ENTERTAINMENT</span>
        </a>

        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))}
            aria-label={theme === 'dark' ? 'Gunakan tema terang' : 'Gunakan tema gelap'}
          >
            {theme === 'dark' ? 'Tema terang' : 'Tema gelap'}
          </button>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="navigasi-utama"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? 'Tutup' : 'Menu'}
          </button>
          <a className="button button--primary header-ticket" href="#agenda" onClick={closeMenu}>
            Lihat Agenda
          </a>
        </div>

        <nav
          className={`site-nav ${isMenuOpen ? 'site-nav--open' : ''}`}
          id="navigasi-utama"
          aria-label="Navigasi utama"
        >
          <a href="#agenda" onClick={closeMenu}>
            Agenda
          </a>
          <a href="#tentang" onClick={closeMenu}>
            Tentang
          </a>
          <a href="#kolektif" onClick={closeMenu}>
            Kolektif
          </a>
          <a href="#kontak" onClick={closeMenu}>
            Kontak
          </a>
        </nav>
      </header>

      <main id="utama" tabIndex={-1}>
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">TOLOS Entertainment</p>
            <h1 id="hero-title">Malam jadi milik kita.</h1>
            <p className="hero-summary">
              Kami menyatukan musik, kultur, dan manusia dalam malam yang terus teringat setelah lampu padam.
            </p>
            <div className="hero-actions">
              <a className="button button--primary" href="#agenda">
                Lihat Agenda
              </a>
              <a className="button button--quiet" href="#kontak">
                Berkolaborasi
              </a>
            </div>
          </div>

          <figure className="hero-visual">
            <img
              src={heroStage}
              alt="Penonton dan musisi dalam suasana konser yang dramatis"
              fetchPriority="high"
            />
          </figure>
        </section>

        <section className="agenda section-shell" id="agenda" aria-labelledby="agenda-title">
          <div className="section-heading reveal">
            <h2 id="agenda-title">Agenda yang menunggu.</h2>
            <p>Setiap pertemuan punya nadanya sendiri. Pilih malam yang ingin kamu bawa pulang.</p>
          </div>

          <div className="agenda-grid">
            {agenda.map((event) => (
              <article className={`${event.className} reveal`} key={event.title}>
                {event.image ? (
                  <figure className="event-image">
                    <img src={event.image} alt={event.alt ?? ''} loading="lazy" />
                  </figure>
                ) : null}
                <div className="event-content">
                  <p className="event-date">{event.date}</p>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  <span className="event-venue">{event.venue}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="manifesto section-shell" id="tentang" aria-labelledby="manifesto-title">
          <div className="manifesto-copy reveal">
            <h2 id="manifesto-title">Kami tidak membuat malam biasa.</h2>
            <p>
              TOLOS menyusun pengalaman yang dimulai dari musik, lalu tumbuh lewat visual, ruang, dan orang-orang
              yang datang.
            </p>
          </div>
          <div className="manifesto-list reveal" aria-label="Cara kami bekerja">
            <p>Musik yang tepat.</p>
            <p>Ruang yang terasa hidup.</p>
            <p>Komunitas yang kembali lagi.</p>
          </div>
        </section>

        <section className="collective section-shell" id="kolektif" aria-labelledby="collective-title">
          <div className="collective-heading reveal">
            <h2 id="collective-title">Banyak suara, satu frekuensi.</h2>
            <p>TOLOS bergerak bersama orang-orang yang percaya bahwa pengalaman baik selalu dibuat secara kolektif.</p>
          </div>

          <div className="collective-layout">
            <div className="collective-list">
              {collective.map((group, index) => (
                <button
                  className={activeCollective === index ? 'collective-item collective-item--active' : 'collective-item'}
                  type="button"
                  key={group.title}
                  onClick={() => setActiveCollective(index)}
                  aria-pressed={activeCollective === index}
                >
                  {group.title}
                </button>
              ))}
            </div>

            <article className="collective-feature reveal" aria-live="polite">
              <figure>
                <img src={backstageArtist} alt="Seniman visual bersiap di area belakang panggung" loading="lazy" />
              </figure>
              <div>
                <p className="eyebrow">{activeGroup.title}</p>
                <p className="collective-summary">{activeGroup.summary}</p>
              </div>
            </article>
          </div>
        </section>

        <section className="closing section-shell" id="kontak" aria-labelledby="contact-title">
          <div className="closing-copy reveal">
            <p className="eyebrow">Proyek baru</p>
            <h2 id="contact-title">Punya ide yang layak memenuhi ruangan?</h2>
            <p>Kami ingin mendengarnya. Ceritakan gagasan, kota, dan waktu yang kamu bayangkan.</p>
            <a className="button button--primary" href="mailto:hello@tolosentertainment.id?subject=Kolaborasi%20dengan%20TOLOS">
              Berkolaborasi
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#utama" aria-label="TOLOS Entertainment, kembali ke atas">
          <span>TOLOS</span>
          <span>ENTERTAINMENT</span>
        </a>
        <div className="footer-links">
          <a href="mailto:hello@tolosentertainment.id">hello@tolosentertainment.id</a>
          <a href={INSTAGRAM_URL} rel="me noopener noreferrer" target="_blank">
            Instagram
          </a>
        </div>
        <p>TOLOS Entertainment. Semua hak dilindungi.</p>
      </footer>
    </div>
  )
}

function App() {
  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/'

  if (normalizedPath === '/road-to-lepaspenat-vol-5') {
    return <EventLanding />
  }

  return <HomeLanding />
}

export default App
