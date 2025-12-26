export const formatCurrency = (value, minimumFractionDigits = 2) => {
  return value.toLocaleString(undefined, { minimumFractionDigits })
}

export const parseStoredFavorites = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || []
  } catch {
    return []
  }
}

export const storeFavorites = (key, favorites) => {
  localStorage.setItem(key, JSON.stringify(favorites))
}
