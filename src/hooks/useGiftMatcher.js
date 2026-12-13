import { useMemo, useState } from 'react'
import { giftDatabase } from '../data/giftDatabase'
import {
  getFavorites,
  removeFavorite,
  saveFavorite,
} from '../utils/storage'

const relationshipOptions = {
  partner: { label: 'Partner', tags: ['birlikte', 'romantik', 'anı'] },
  family: { label: 'Aile', tags: ['aile', 'paylaşım', 'anı'] },
  friend: { label: 'Arkadaşlık', tags: ['birlikte', 'eğlenceli', 'oyun', 'keşif'] },
  colleague: { label: 'İş ilişkisi', tags: ['minimalist', 'pratik', 'gurme'] },
  other: { label: 'Yakınlık', tags: ['birlikte', 'kişiye özel', 'anı'] },
}

const specialDayOptions = {
  birthday: { label: 'Doğum günü', tags: ['doğum günü', 'kutlama', 'kişiye özel', 'tatlı', 'anı'] },
  anniversary: { label: 'Yıl dönümü', tags: ['romantik', 'birlikte', 'anı', 'kişiye özel', 'takı'] },
  'valentines-day': { label: 'Sevgililer Günü', tags: ['romantik', 'duygusal', 'birlikte', 'çiçek', 'takı'] },
  'mothers-day': { label: 'Anneler Günü', tags: ['aile', 'çiçek', 'bitki', 'duygusal', 'anı'] },
  'fathers-day': { label: 'Babalar Günü', tags: ['aile', 'pratik', 'teknoloji', 'gurme', 'anı'] },
  graduation: { label: 'Mezuniyet', tags: ['kitap', 'keşif', 'yaratıcı', 'anı', 'kişiye özel'] },
  'new-job': { label: 'Yeni iş', tags: ['pratik', 'teknoloji', 'konfor', 'kişiye özel', 'minimalist'] },
  'new-home': { label: 'Yeni ev', tags: ['ev', 'konfor', 'bitki', 'seramik', 'sanat'] },
  'just-because': { label: 'İçimden geldi', tags: ['kişiye özel', 'romantik', 'anı', 'duygusal'] },
}

const senderExpressionOptions = {
  words: { label: 'Kelimeler', tags: ['duygusal', 'kitap', 'anı', 'kişiye özel'] },
  humor: { label: 'Mizah', tags: ['eğlenceli', 'oyun', 'renkli', 'neşeli', 'birlikte'] },
  memories: { label: 'Anılar', tags: ['anı', 'birlikte', 'fotoğraf', 'müzik', 'romantik'] },
  details: { label: 'İncelik', tags: ['sakin', 'doğa', 'minimalist', 'ev', 'konfor'] },
  handmade: { label: 'El emeği', tags: ['yaratıcı', 'sanat', 'seramik', 'kişiye özel'] },
}

const loveLanguageOptions = {
  'words-of-affirmation': { label: 'Güzel sözler', tags: ['duygusal', 'kitap', 'anı', 'kişiye özel'] },
  'quality-time': { label: 'Kaliteli zaman', tags: ['birlikte', 'anı', 'sohbet', 'romantik'] },
  'acts-of-service': { label: 'Özen', tags: ['pratik', 'konfor', 'ev', 'rahatlama'] },
  'receiving-gifts': { label: 'Özenli hediye', tags: ['kişiye özel', 'takı', 'zarif', 'kutlama'] },
  'physical-touch': { label: 'Yakınlık', tags: ['romantik', 'birlikte', 'konfor', 'rahatlama'] },
}

const traitLabels = {
  kahve: 'Kahve',
  kitap: 'Kitap',
  doğa: 'Doğa',
  sanat: 'Sanat',
  müzik: 'Müzik',
  gurme: 'Gurme',
  seramik: 'Seramik',
  fotoğraf: 'Fotoğraf',
  oyun: 'Oyun',
  sakin: 'Sakin',
  macera: 'Macera',
  minimalist: 'Minimalist',
  yaratıcı: 'Yaratıcı',
  tatlı: 'Tatlı',
  birlikte: 'Kaliteli zaman',
}

const semanticConcepts = [
  {
    label: 'Doğa & Huzur',
    roots: ['doga', 'deniz', 'yagmur', 'yuruyus', 'bitki', 'kamp', 'piknik', 'bahce', 'acikhava'],
    tags: ['doğa', 'deniz', 'yağmur', 'yürüyüş', 'bitki', 'kamp', 'piknik', 'keşif', 'sakin', 'rahatlama', 'konfor', 'çay', 'ev', 'spor'],
  },
  {
    label: 'Nostaljik',
    roots: ['ani', 'eski', 'fotograf', 'cocukluk', 'retro', 'nostalji', 'hatira', 'gecmis'],
    tags: ['anı', 'duygusal', 'fotoğraf', 'müzik', 'kişiye özel', 'aile', 'klasik'],
    senderStyles: ['nostalgic'],
  },
  {
    label: 'Edebi & Düşünsel',
    roots: ['kitap', 'kitab', 'okum', 'yaz', 'siir', 'edebiyat', 'kahve', 'dusun', 'roman', 'mektup'],
    tags: ['kitap', 'kahve', 'sakin', 'sohbet', 'mektup', 'duygusal', 'yaratıcı', 'anı'],
  },
  {
    label: 'Sanatsal',
    roots: ['resim', 'muzik', 'tasarim', 'estetik', 'cizim', 'sanat', 'seramik', 'fotograf'],
    tags: ['sanat', 'müzik', 'tasarım', 'seramik', 'yaratıcı', 'fotoğraf', 'renkli', 'atölye', 'takı'],
    senderStyles: ['handmade'],
  },
  {
    label: 'Mizahi',
    roots: ['komik', 'saka', 'espri', 'gulums', 'gulme', 'mizah', 'eglenceli', 'nesel', 'enerjik', 'kahkaha'],
    tags: ['eğlenceli', 'oyun', 'neşeli', 'birlikte', 'renkli'],
    senderStyles: ['playful'],
  },
  {
    label: 'El emeği',
    roots: ['el emegi', 'el yap', 'el isi', 'kendi yap', 'orgu', 'dikis', 'isleme', 'uret', 'yarat'],
    tags: ['el emeği', 'yaratıcı', 'sanat', 'seramik', 'kişiye özel', 'fotoğraf', 'takı'],
    senderStyles: ['handmade'],
  },
  {
    label: 'Romantik',
    roots: ['ask', 'sev', 'kalp', 'ozel', 'birlikte', 'romantik'],
    tags: ['romantik', 'duygusal', 'kişiye özel', 'birlikte', 'anı', 'takı', 'çiçek', 'mektup'],
    senderStyles: ['grand', 'nostalgic'],
  },
  {
    label: 'Sade & Zarif',
    roots: ['sade', 'zarif', 'minimal', 'yalin', 'abartisiz', 'ince dusun'],
    tags: ['minimalist', 'sakin', 'ev', 'konfor', 'zarif', 'kişiye özel'],
    senderStyles: ['minimalist'],
  },
  {
    label: 'Gösterişli',
    roots: ['gosteris', 'gorkem', 'iddiali', 'abartili', 'buyuk surpriz'],
    tags: ['kutlama', 'romantik', 'takı', 'kişiye özel'],
    senderStyles: ['grand'],
  },
  {
    label: 'Sakin',
    roots: ['huzur', 'sessiz', 'dinlen', 'dingin', 'sakin', 'rahatla'],
    tags: ['sakin', 'rahatlama', 'konfor', 'çay', 'ev', 'bitki', 'doğa'],
    senderStyles: ['minimalist'],
  },
]

const receiverAgeSignals = (age) => {
  if (Number(age) < 25) return { label: 'Enerjik', tags: ['enerjik', 'eğlenceli', 'oyun', 'keşif', 'dans', 'konser'] }
  if (Number(age) >= 60) return { label: 'Olgun', tags: ['sakin', 'aile', 'anı', 'kitap', 'bitki', 'konfor'] }
  return { label: 'Yetişkin', tags: ['birlikte', 'kahve', 'gurme', 'ev', 'anı', 'konfor'] }
}

function normalizeText(value) {
  return String(value)
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
}

function tokenize(text) {
  return normalizeText(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean)
}

function fieldMatchesRoot(field, root) {
  const normalizedRoot = normalizeText(root)
  if (normalizedRoot.includes(' ')) return normalizeText(field.text).includes(normalizedRoot)
  return field.tokens.some((token) => token.startsWith(normalizedRoot))
}

function analyzeSemanticText(profile) {
  const fields = [
    { source: 'recipient', text: profile.narrative || '' },
    { source: 'sender', text: profile.senderNarrative || '' },
  ].map((field) => ({ ...field, tokens: tokenize(field.text) }))
  return semanticConcepts.flatMap((concept) => {
    const matchedRoots = concept.roots.filter((root) =>
      fields.some((field) => fieldMatchesRoot(field, root)))
    if (!matchedRoots.length) return []

    const sources = fields
      .filter((field) => matchedRoots.some((root) => fieldMatchesRoot(field, root)))
      .map((field) => field.source)

    return [{ ...concept, sources }]
  })
}

function hasTagOverlap(gift, tags) {
  const giftTags = new Set(gift.tags.map(normalizeText))
  return tags.some((tag) => giftTags.has(normalizeText(tag)))
}

function getTagAffinity(gift, tags) {
  const uniqueTags = [...new Set(tags.map(normalizeText))]
  if (!uniqueTags.length) return 0
  const giftTags = new Set(gift.tags.map(normalizeText))
  return uniqueTags.filter((tag) => giftTags.has(tag)).length / uniqueTags.length
}

function getTraitAssociationTags(trait) {
  const concepts = semanticConcepts.filter((concept) =>
    concept.tags.some((tag) => normalizeText(tag) === normalizeText(trait)))
  return [...new Set([trait, ...concepts.flatMap((concept) => concept.tags)])]
}

function getSelectedLoveLanguages(value) {
  if (Array.isArray(value)) return value.filter((language) => loveLanguageOptions[language])
  return value && loveLanguageOptions[value] ? [value] : []
}

function createSignal(label, tags, scoreAffinity, fallbackAffinity = scoreAffinity) {
  return { label, tags, scoreAffinity, fallbackAffinity }
}

function createFactor(signals) {
  if (!signals.length) return null
  return {
    score: signals.reduce((total, signal) => total + signal.scoreAffinity, 0) / signals.length,
    signals,
  }
}

function createSemanticFactor(gift, concepts) {
  return createFactor(concepts.map((concept) => {
    const matchesStyle = (concept.senderStyles || []).some((style) => gift.senderStyles.includes(style))
    const matched = matchesStyle || hasTagOverlap(gift, concept.tags)
    return createSignal(
      concept.label,
      concept.tags,
      matched ? 1 : 0,
      matchesStyle ? 1 : getTagAffinity(gift, concept.tags),
    )
  }))
}

function getStepFactors(gift, profile, concepts) {
  const relationship = relationshipOptions[profile.maritalStatus]
  const specialDay = specialDayOptions[profile.specialDay]
  const ageSignal = profile.age ? receiverAgeSignals(profile.age) : null
  const traits = profile.traits || []
  const loveLanguages = getSelectedLoveLanguages(profile.loveLanguage)
  const expressions = profile.senderExpressions || []

  const stepOne = [
    relationship
      ? createFactor([createSignal(
        relationship.label,
        relationship.tags,
        getTagAffinity(gift, relationship.tags),
      )])
      : null,
    specialDay
      ? createFactor([createSignal(
        specialDay.label,
        specialDay.tags,
        getTagAffinity(gift, specialDay.tags),
      )])
      : null,
    ageSignal
      ? createFactor([createSignal(
        ageSignal.label,
        ageSignal.tags,
        getTagAffinity(gift, ageSignal.tags),
      )])
      : null,
  ].filter(Boolean)

  const stepTwo = [
    createFactor(traits.map((trait) => createSignal(
      traitLabels[trait] || trait,
      getTraitAssociationTags(trait),
      hasTagOverlap(gift, [trait]) ? 1 : 0,
      getTagAffinity(gift, getTraitAssociationTags(trait)),
    ))),
    createFactor(loveLanguages.map((language) => createSignal(
      loveLanguageOptions[language].label,
      loveLanguageOptions[language].tags,
      gift.loveLanguages.includes(language) ? 1 : 0,
      getTagAffinity(gift, loveLanguageOptions[language].tags),
    ))),
    createSemanticFactor(gift, concepts.filter((concept) => concept.sources.includes('recipient'))),
  ].filter(Boolean)

  const stepThree = [
    createFactor(expressions.map((expression) => {
      const option = senderExpressionOptions[expression]
      const matched = option && hasTagOverlap(gift, option.tags)
      return createSignal(
        option?.label || expression,
        option?.tags || [expression],
        matched ? 1 : 0,
        option ? getTagAffinity(gift, option.tags) : 0,
      )
    })),
    createSemanticFactor(gift, concepts.filter((concept) => concept.sources.includes('sender'))),
  ].filter(Boolean)

  return [stepOne, stepTwo, stepThree]
}

function getWeightedSignals(steps) {
  const activeSteps = steps.filter((factors) => factors.length)
  const stepWeight = activeSteps.length ? 1 / activeSteps.length : 0
  return activeSteps.flatMap((factors) => {
    const factorWeight = stepWeight / factors.length
    return factors.flatMap((factor) => {
      const signalWeight = factorWeight / factor.signals.length
      return factor.signals.map((signal) => ({
        ...signal,
        contribution: signalWeight * signal.scoreAffinity,
        fallbackContribution: signalWeight * signal.fallbackAffinity,
      }))
    })
  })
}

function formatSignal(label) {
  return label.charAt(0).toLocaleUpperCase('tr-TR') + label.slice(1)
}

function getMatchTags(gift, weightedSignals) {
  const directSignals = new Map()
  weightedSignals.forEach((signal) => {
    if (signal.scoreAffinity <= 0) return
    const key = normalizeText(signal.label)
    const existing = directSignals.get(key)
    directSignals.set(key, {
      label: existing?.label || signal.label,
      contribution: (existing?.contribution || 0) + signal.contribution,
    })
  })

  const selected = [...directSignals.values()]
    .sort((a, b) => b.contribution - a.contribution)
    .slice(0, 5)
  const selectedKeys = new Set(selected.map((signal) => normalizeText(signal.label)))

  if (selected.length < 2) {
    const fallbackSignals = new Map()
    weightedSignals.forEach((signal) => {
      const key = normalizeText(signal.label)
      if (selectedKeys.has(key) || signal.fallbackAffinity <= 0) return
      const existing = fallbackSignals.get(key)
      fallbackSignals.set(key, {
        label: existing?.label || signal.label,
        contribution: (existing?.contribution || 0) + signal.fallbackContribution,
      })
    })
    const orderedFallbacks = [...fallbackSignals.values()]
      .sort((a, b) => b.contribution - a.contribution)
    for (const signal of orderedFallbacks) {
      if (selected.length >= 2) break
      selected.push(signal)
      selectedKeys.add(normalizeText(signal.label))
    }
  }

  if (selected.length < 2) {
    gift.tags.forEach((tag) => {
      const label = formatSignal(tag)
      const key = normalizeText(label)
      if (selectedKeys.has(key) || selected.length >= 2) return
      selected.push({ label, contribution: 0 })
      selectedKeys.add(key)
    })
  }

  return selected.slice(0, 5).map((signal) => formatSignal(signal.label))
}

function scoreGift(gift, profile, concepts) {
  const steps = getStepFactors(gift, profile, concepts)
  const activeSteps = steps.filter((factors) => factors.length)
  const score = activeSteps.length
    ? Math.round(activeSteps.reduce((total, factors) => {
      const stepScore = factors.reduce((sum, factor) => sum + factor.score, 0) / factors.length
      return total + stepScore
    }, 0) / activeSteps.length * 100)
    : 0

  return {
    score,
    matchTags: getMatchTags(gift, getWeightedSignals(steps)),
  }
}

export default function useGiftMatcher(profile) {
  const [favorites, setFavorites] = useState(getFavorites)
  const [refreshIndex, setRefreshIndex] = useState(0)

  const { matches, featuredMatches, rankedMatches } = useMemo(() => {
    const concepts = analyzeSemanticText(profile)
    const scoredGifts = giftDatabase
      .map((gift) => {
        const { score, matchTags } = scoreGift(gift, profile, concepts)
        return {
          ...gift,
          score,
          matchTags,
        }
      })

    const highestScore = Math.max(...scoredGifts.map((gift) => gift.score))
    const sortByMatchScore = (a, b) => b.matchScore - a.matchScore
      || b.score - a.score
      || a.id.localeCompare(b.id)
    const rankedGifts = scoredGifts
      .map((gift) => {
        const matchScore = highestScore ? (gift.score / highestScore) * 100 : 65
        return {
          ...gift,
          matchScore,
          matchPercent: Math.round(matchScore),
        }
      })
      .sort(sortByMatchScore)
    const refreshTiedScores = (gifts) => {
      const groups = []
      gifts.forEach((gift) => {
        const lastGroup = groups[groups.length - 1]
        if (lastGroup && lastGroup[0].matchScore === gift.matchScore) lastGroup.push(gift)
        else groups.push([gift])
      })
      return groups.flatMap((group) => {
        const offset = group.length ? refreshIndex % group.length : 0
        return [...group.slice(offset), ...group.slice(0, offset)]
      })
    }
    const rankedMatches = refreshTiedScores(rankedGifts)
    const categoryCounts = new Map()
    const matches = []
    for (const gift of rankedMatches) {
      const categoryCount = categoryCounts.get(gift.category) || 0
      if (categoryCount >= 2) continue
      matches.push(gift)
      categoryCounts.set(gift.category, categoryCount + 1)
      if (matches.length === 6) break
    }

    return {
      matches,
      featuredMatches: matches,
      rankedMatches,
    }
  }, [profile, refreshIndex])

  function toggleFavorite(gift) {
    const nextFavorites = favorites.some((item) => item.id === gift.id)
      ? removeFavorite(gift.id)
      : saveFavorite(gift)
    setFavorites(nextFavorites)
  }

  return {
    matches,
    featuredMatches,
    rankedMatches,
    favorites,
    syncFavorites: setFavorites,
    toggleFavorite,
    isFavorite: (giftId) => favorites.some((gift) => gift.id === giftId),
    refreshSuggestions: () => setRefreshIndex((index) => index + 1),
  }
}
