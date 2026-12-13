import { useEffect } from 'react'
import { removeFavorite } from '../utils/storage'

const categoryLabels = {
  Gastronomi: 'Yiyecek & İçecek',
  'Lezzet & İkram': 'Yiyecek & İçecek',
  Mücevherat: 'Takı & Aksesuar',
  'Takı & Mücevher': 'Takı & Aksesuar',
}

function CloseIcon() {
  return <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" /></svg>
}

export default function FavoritesDrawer({ open, onClose, favorites, profiles, onFavoritesChange, onDeleteProfile, onLoadProfile }) {
  useEffect(() => {
    if (!open) return undefined
    function onKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  function deleteFavorite(id) {
    onFavoritesChange(removeFavorite(id))
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      <button className="absolute inset-0 cursor-default bg-ink/35 backdrop-blur-[2px]" onClick={onClose} aria-label="Çekmeceyi kapat" />
      <aside className="drawer-panel absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-paper shadow-2xl" aria-label="Kaydedilenler" aria-modal="true" role="dialog">
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-terracotta uppercase">Küçük sandığın</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-ink">Kaydedilenler</h2>
          </div>
          <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full bg-white text-muted transition hover:text-ink" aria-label="Kapat"><CloseIcon /></button>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-ink">Favori hediyeler</h3>
              <span className="rounded-full bg-cream px-2.5 py-1 text-xs font-bold text-terracotta">{favorites.length}</span>
            </div>
            {favorites.length ? (
              <ul className="space-y-2">
                {favorites.map((gift) => (
                  <li className="flex items-center gap-3 rounded-2xl bg-white p-3" key={gift.id}>
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl gift-art-${gift.color}`} aria-hidden="true">{gift.emoji}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-ink">{gift.title}</span>
                      <span className="mt-0.5 block text-xs text-muted">{categoryLabels[gift.category] || gift.category}</span>
                    </span>
                    <button className="px-2 py-2 text-xs font-semibold text-terracotta hover:underline" type="button" onClick={() => deleteFavorite(gift.id)}>Sil</button>
                  </li>
                ))}
              </ul>
            ) : <p className="rounded-2xl bg-white p-4 text-sm text-muted">Henüz favori yok. Beğendiğin fikrin kalbine dokun.</p>}
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-ink">Alıcı profilleri</h3>
              <span className="rounded-full bg-cream px-2.5 py-1 text-xs font-bold text-terracotta">{profiles.length}</span>
            </div>
            {profiles.length ? (
              <ul className="space-y-2">
                {profiles.map((profile) => (
                  <li className="flex items-center gap-3 rounded-2xl bg-white p-3" key={profile.id}>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sage-light text-xl" aria-hidden="true">♡</span>
                    <button className="min-w-0 flex-1 text-left" type="button" onClick={() => { onLoadProfile(profile); onClose() }}>
                      <span className="block truncate text-sm font-semibold text-ink">{profile.recipientName || 'İsimsiz alıcı'}</span>
                      <span className="mt-0.5 block text-xs text-muted">{profile.traits?.slice(0, 3).join(' · ') || 'Kaydedilmiş hediye tercihleri'}</span>
                    </button>
                    <button className="px-2 py-2 text-xs font-semibold text-terracotta hover:underline" type="button" onClick={() => onDeleteProfile(profile.id)}>Sil</button>
                  </li>
                ))}
              </ul>
            ) : <p className="rounded-2xl bg-white p-4 text-sm text-muted">Henüz profil kaydedilmedi. Formu doldururken profili kaydedebilirsin.</p>}
          </section>
        </div>
        <div className="border-t border-line px-6 py-4 text-center text-xs text-muted">Güzel düşünceler, hep elinin altında.</div>
      </aside>
    </div>
  )
}
