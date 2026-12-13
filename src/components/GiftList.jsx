import { useMemo, useState } from 'react'
import { giftCategories } from '../data/giftDatabase'
import GiftCard from './GiftCard'

export default function GiftList({
  matches,
  featuredMatches,
  isFavorite,
  onToggleFavorite,
  onRefresh,
  hasGeneratedResults,
  resultsRef,
}) {
  const [activeCategory, setActiveCategory] = useState('Tümü')
  const filteredMatches = useMemo(
    () => activeCategory === 'Tümü'
      ? featuredMatches
      : matches.filter((gift) => gift.category === activeCategory).slice(0, 3),
    [activeCategory, featuredMatches, matches],
  )

  return (
    <section className="min-w-0" aria-labelledby="gift-list-heading">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-terracotta uppercase">Senin için seçtik</p>
          <h2 id="gift-list-heading" className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">İçinden geçeni bul</h2>
          <p className="mt-1 text-sm text-muted">Küçük bir düşünce, büyük bir gülümseme.</p>
        </div>
        <button type="button" className="button-quiet" onClick={onRefresh}>
          <span aria-hidden="true">↻</span> Farklı öneriler getir
        </button>
      </div>

      {hasGeneratedResults && (
        <div ref={resultsRef} className="scroll-mt-24 mb-5">
          <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
            Tam sana göre fikirler hazır. İçlerinden hangisi ona benziyor?
          </h2>
        </div>
      )}

      <div className="category-tabs mb-5 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Hediye kategorileri">
        {giftCategories.map((category) => (
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`category-tab ${activeCategory === category ? 'category-tab-active' : ''}`}
            onClick={() => setActiveCategory(category)}
            key={category}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredMatches.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredMatches.map((gift, index) => (
            <GiftCard
              gift={gift}
              index={index}
              isFavorite={isFavorite(gift.id)}
              onToggleFavorite={onToggleFavorite}
              key={gift.id}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-line bg-white p-10 text-center">
          <span className="text-4xl" aria-hidden="true">🌷</span>
          <p className="mt-3 font-display text-xl font-semibold text-ink">Bu turda bu kategoriden fikir çıkmadı.</p>
          <p className="mt-1 text-sm text-muted">Başka bir kategori seçebilir veya yeni öneriler isteyebilirsin.</p>
        </div>
      )}
    </section>
  )
}
