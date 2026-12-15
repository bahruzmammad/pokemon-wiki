export function capitalize(value = '') {
  if (!value) return ''
  return value.charAt(0).toUpperCase() + value.slice(1)
}

export function formatName(value = '') {
  if (!value) return ''
  return value
    .split('-')
    .filter(Boolean)
    .map((part) => capitalize(part))
    .join(' ')
}

export function formatId(id) {
  return `#${String(id ?? 0).padStart(3, '0')}`
}

export function formatHeight(decimetres) {
  if (!Number.isFinite(decimetres)) return '—'
  return `${(decimetres / 10).toFixed(1)} m`
}

export function formatWeight(hectograms) {
  if (!Number.isFinite(hectograms)) return '—'
  return `${(hectograms / 10).toFixed(1)} kg`
}

const STAT_LABELS = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
}

export function formatStatName(value = '') {
  return STAT_LABELS[value] ?? formatName(value)
}

export function formatLabel(value, fallback = 'Unknown') {
  if (!value || value === 'none') return fallback
  return formatName(value)
}
