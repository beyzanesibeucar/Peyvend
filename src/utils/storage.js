const FAVORITES_KEY = 'birlikte:favorites'
const PROFILES_KEY = 'birlikte:profiles'

function readList(key) {
  if (typeof window === 'undefined') return []

  try {
    const value = JSON.parse(window.localStorage.getItem(key) || '[]')
    return Array.isArray(value) ? value : []
  } catch (error) {
    console.error(`LocalStorage verisi okunamadı (${key}).`, error)
    return []
  }
}

function writeList(key, value) {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error(`LocalStorage verisi kaydedilemedi (${key}).`, error)
  }
}

export const getFavorites = () => readList(FAVORITES_KEY)

export function saveFavorite(gift) {
  const favorites = getFavorites()
  if (!favorites.some((item) => item.id === gift.id)) {
    writeList(FAVORITES_KEY, [...favorites, gift])
  }
  return getFavorites()
}

export function removeFavorite(giftId) {
  const favorites = getFavorites().filter((gift) => gift.id !== giftId)
  writeList(FAVORITES_KEY, favorites)
  return favorites
}

export const getSavedProfiles = () => readList(PROFILES_KEY)

export function saveProfile(profile) {
  const profiles = getSavedProfiles()
  const id = profile.id || `profile-${Date.now()}`
  const savedProfile = { ...profile, id }
  writeList(PROFILES_KEY, [...profiles.filter((item) => item.id !== id), savedProfile])
  return savedProfile
}

export function removeProfile(profileId) {
  const profiles = getSavedProfiles().filter((profile) => profile.id !== profileId)
  writeList(PROFILES_KEY, profiles)
  return profiles
}
