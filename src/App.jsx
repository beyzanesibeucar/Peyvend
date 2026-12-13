import { useRef, useState } from 'react'
import FavoritesDrawer from './components/FavoritesDrawer'
import FilterForm from './components/FilterForm'
import GiftList from './components/GiftList'
import useGiftMatcher from './hooks/useGiftMatcher'
import { getSavedProfiles, removeProfile, saveProfile } from './utils/storage'

const defaultProfile = {
  age: '',
  gender: '',
  maritalStatus: '',
  specialDay: '',
  traits: [],
  narrative: '',
  loveLanguage: [],
  senderExpressions: [],
  senderNarrative: '',
}
const profileFields = [...Object.keys(defaultProfile), 'recipientName', 'saveProfile', 'id']

function SparkleMark() {
  return (
    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-terracotta text-xl text-white shadow-sm" aria-hidden="true">✳</span>
  )
}

function scrollToElement(element) {
  const root = document.documentElement
  const originalScrollBehavior = root.style.scrollBehavior
  const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0
  const startPosition = window.scrollY
  const targetPosition = Math.max(
    0,
    startPosition + element.getBoundingClientRect().top - headerHeight - 24,
  )
  const distance = targetPosition - startPosition
  let startTime

  root.style.scrollBehavior = 'auto'

  function animate(timestamp) {
    if (startTime === undefined) startTime = timestamp
    const progress = Math.min((timestamp - startTime) / 900, 1)
    const easedProgress = progress < 0.5
      ? 4 * progress ** 3
      : 1 - ((-2 * progress + 2) ** 3) / 2

    window.scrollTo(0, startPosition + distance * easedProgress)

    if (progress < 1) {
      window.requestAnimationFrame(animate)
    } else {
      root.style.scrollBehavior = originalScrollBehavior
    }
  }

  window.requestAnimationFrame(animate)
}

function App() {
  const [profile, setProfile] = useState(defaultProfile)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [savedProfiles, setSavedProfiles] = useState(getSavedProfiles)
  const [profileToLoad, setProfileToLoad] = useState(null)
  const [formKey, setFormKey] = useState(0)
  const [notice, setNotice] = useState('')
  const [hasGeneratedResults, setHasGeneratedResults] = useState(false)
  const resultsRef = useRef(null)
  const {
    matches,
    featuredMatches,
    favorites,
    syncFavorites,
    toggleFavorite,
    isFavorite,
    refreshSuggestions,
  } = useGiftMatcher(profile)

  function showNotice(message) {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 4500)
  }

  function handleSubmit(nextProfile) {
    setProfile(nextProfile)
    setHasGeneratedResults(true)
    window.setTimeout(() => {
      if (resultsRef.current) scrollToElement(resultsRef.current)
    }, 100)
  }

  function handleSaveProfile(nextProfile) {
    const savedProfile = saveProfile(nextProfile)
    setSavedProfiles((profiles) => [...profiles.filter((item) => item.id !== savedProfile.id), savedProfile])
    showNotice(`${nextProfile.recipientName || 'Alıcı'} profili kaydedildi.`)
  }

  function handleDeleteProfile(profileId) {
    setSavedProfiles(removeProfile(profileId))
  }

  function loadProfile(savedProfile) {
    const profile = {
      ...defaultProfile,
      recipientName: '',
      saveProfile: false,
      ...Object.fromEntries(Object.entries(savedProfile).filter(([field]) => profileFields.includes(field))),
    }
    setProfile(profile)
    setProfileToLoad(profile)
    setFormKey((key) => key + 1)
    showNotice(`${savedProfile.recipientName || 'Alıcı'} profili yüklendi.`)
    window.requestAnimationFrame(() => document.getElementById('hediye-bul')?.scrollIntoView({ behavior: 'smooth' }))
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8" aria-label="Ana navigasyon">
          <a href="#" className="flex items-center gap-3" aria-label="PEYVEND ana sayfa">
            <SparkleMark />
            <span className="text-sm font-bold tracking-[0.2em] text-ink">PEYVEND</span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-semibold text-muted md:flex">
            <a className="transition hover:text-ink" href="#hediye-bul">Hediye bul</a>
            <a className="transition hover:text-ink" href="#nasil-calisir">Nasıl çalışır?</a>
            <a className="transition hover:text-ink" href="#hakkimizda">Hakkımızda</a>
          </div>
          <button
            type="button"
            className="button-favorites"
            aria-label={`Kaydettiklerim${favorites.length ? `, ${favorites.length} kayıt` : ''}`}
            onClick={() => setDrawerOpen(true)}
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M20.8 8.8c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z" /></svg>
            <span className="hidden sm:inline">Kaydettiklerim</span>
            {favorites.length > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-terracotta px-1 text-[10px] text-white">{favorites.length}</span>}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero-section relative overflow-hidden px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <span className="hero-orb hero-orb-one" aria-hidden="true" />
          <span className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl text-center">
            <h1 className="mx-auto max-w-3xl font-display text-5xl leading-[1.05] font-semibold tracking-tight text-ink sm:text-7xl">
              Kalbe değen <span className="text-terracotta italic">incelik.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Birkaç küçük ipucu ver. Onun karakterine, sevgi diline ve senin tarzına yakışan fikirleri birlikte bulalım.
            </p>
            <a href="#hediye-bul" className="button-primary mt-7 inline-flex">
              Hediye fikrini bul <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section id="hediye-bul" className="scroll-mt-24 px-5 py-10 sm:px-8 sm:py-14">
          <div className="mx-auto max-w-7xl">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-terracotta uppercase">Düşünceli olmanın küçük yolu</p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">Ona özel bir şey bulalım.</h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted">İlk aklına gelen doğru cevap. Kusursuz olmak zorunda değil, onu anlatması yeterli.</p>
            </div>

            {notice && <p className="mb-5 rounded-2xl border border-sage/20 bg-sage-light px-4 py-3 text-sm font-medium text-sage" role="status">{notice}</p>}

            <div className="grid items-start gap-8 lg:grid-cols-[minmax(320px,0.82fr)_minmax(0,1.55fr)]">
              <div className="lg:sticky lg:top-24">
                <FilterForm
                  key={formKey}
                  initialProfile={profileToLoad || undefined}
                  onSubmit={handleSubmit}
                  onSaveProfile={handleSaveProfile}
                />
                <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-white/60 px-4 py-3">
                  <span className="text-xl" aria-hidden="true">🔒</span>
                  <p className="text-xs leading-relaxed text-muted">Paylaştıkların yalnızca bu tarayıcıda saklanır. Dilediğinde silebilirsin.</p>
                </div>
              </div>
              <GiftList
                matches={matches}
                featuredMatches={featuredMatches}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                onRefresh={refreshSuggestions}
                hasGeneratedResults={hasGeneratedResults}
                resultsRef={resultsRef}
              />
            </div>
          </div>
        </section>

        <section id="nasil-calisir" className="border-y border-line bg-[#f8f3e9] px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-9 max-w-xl text-center">
              <p className="text-xs font-bold tracking-[0.16em] text-terracotta uppercase">Küçük adımlar, içten sürprizler</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink">Nasıl çalışır?</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ['01', 'Onu bize anlat', 'Yaş, hobiler ve sevdiği şeylerden birkaçını seç.'],
                ['02', 'Sana göre eşleştirelim', 'Karakterini ve sevgi dilini düşünerek fikirleri öne çıkaralım.'],
                ['03', 'Kendi dokunuşunu kat', 'Hediyeyi kişisel kılacak küçük bir fikri de yanında verelim.'],
              ].map(([number, title, description]) => (
                <article className="rounded-3xl border border-line bg-white p-6 sm:p-7" key={number}>
                  <span className="font-display text-4xl font-semibold text-terracotta/35">{number}</span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="hakkimizda" className="scroll-mt-24 border-b border-line px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold tracking-[0.16em] text-terracotta uppercase">PEYVEND</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">PEYVEND Üzerine</h2>
            <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
              Farsçada 'bağ, gönül bağı' anlamına gelen Peyvend; hiçbir ticari kaygı, reklam veya satış amacı gütmeyen bağımsız bir fikir pusulasıdır. Birini gerçekten tanıyarak seçilen hediyenin kalbe değdiği inancıyla; onu anlatışınla kendi dokunuşunu buluşturmak ve aranızdaki bağa yakışan o ince fikri fısıldamak için tasarlandı.
            </p>
          </div>
        </section>
      </main>

      <footer id="alt-bilgi" className="px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <a href="#" className="flex items-center gap-3 text-sm font-bold tracking-[0.2em]"><SparkleMark /> PEYVEND</a>
          <p className="text-xs text-muted">PEYVEND · Sevgiyle düşünülmüş, özenle seçilmiş. © 2026 [Beyza Nesibe Uçar] · Tüm Hakları Saklıdır</p>
          <a href="#hediye-bul" className="text-xs font-semibold text-terracotta hover:underline">Başa dön ↑</a>
        </div>
      </footer>

      <FavoritesDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        favorites={favorites}
        profiles={savedProfiles}
        onFavoritesChange={syncFavorites}
        onDeleteProfile={handleDeleteProfile}
        onLoadProfile={loadProfile}
      />
    </div>
  )
}

export default App
