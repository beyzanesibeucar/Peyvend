function HeartIcon({ filled }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.8 8.8c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z" />
    </svg>
  )
}

export default function GiftCard({ gift, isFavorite, onToggleFavorite, index = 0 }) {
  return (
    <article className="gift-card group">
      <div className={`gift-art gift-art-${gift.color}`}>
        <span className="gift-emoji" role="img" aria-label={gift.category}>{gift.emoji}</span>
        <span className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold tracking-wide text-ink backdrop-blur">{gift.category}</span>
        <span className="absolute right-4 top-4 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-bold text-terracotta backdrop-blur">#{String(index + 1).padStart(2, '0')} fikir</span>
        <button
          type="button"
          className={`absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white shadow-sm transition hover:scale-105 ${isFavorite ? 'text-terracotta' : 'text-muted'}`}
          aria-label={isFavorite ? `${gift.title} favorilerden çıkar` : `${gift.title} favorilere ekle`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(gift)}
        >
          <HeartIcon filled={isFavorite} />
        </button>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl leading-tight font-semibold text-ink">{gift.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{gift.description}</p>
          </div>
          <span className="shrink-0 rounded-full bg-cream px-2.5 py-1 text-[11px] font-bold text-terracotta">♡ {gift.matchPercent}%</span>
        </div>
        {gift.matchTags?.length >= 2 && (
          <p className="mt-4 text-xs text-stone-500">✦ {gift.matchTags.join(' · ')}</p>
        )}
        <div className="mt-4 rounded-2xl bg-cream/70 p-3">
          <p className="text-xs font-medium tracking-normal text-terracotta">Bir de senden bir dokunuş</p>
          <p className="mt-1.5 text-xs leading-relaxed text-ink">{gift.personalTouchIdea}</p>
        </div>
      </div>
    </article>
  )
}
