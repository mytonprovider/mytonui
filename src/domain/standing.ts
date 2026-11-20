import type { Provider } from "./catalog"

const FREE_LOW = 15
const FREE_WARN = 25

export type FreeTone = "red" | "orange" | "normal"

// The place by rating among the providers given, which a list passes as what its filters keep; the unrated have none.
export const rankByRating = (providers: Provider[]): Record<string, number> => {
  const ranks: Record<string, number> = {}
  providers
    .filter((provider) => (provider.rating ?? 0) > 0)
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || a.pubkey.localeCompare(b.pubkey))
    .forEach((provider, index) => {
      ranks[provider.pubkey] = index + 1
    })
  return ranks
}

// Kept inside 0–100: a provider that reports more used than total shows none left, not a negative share.
export const freePercent = (provider: Provider): number | null => {
  const total = provider.telemetry?.totalSpaceBytes ?? null
  const used = provider.telemetry?.usedSpaceBytes ?? null
  if (total === null || used === null || total <= 0) return null
  return Math.min(100, Math.max(0, ((total - used) / total) * 100))
}

// Plenty of room stays quiet; only running low takes a colour.
export const freeTone = (percent: number): FreeTone =>
  percent <= FREE_LOW ? "red" : percent <= FREE_WARN ? "orange" : "normal"
