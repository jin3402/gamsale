import { resolveStoreUrl } from '../api/storeUrl'
import type { GameDeal, Platform } from '../types'

const STORAGE_KEY = 'game-deal-alert:wishlist:v1'

export function loadWishlist(): GameDeal[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    // 닌텐도처럼 더 이상 다루지 않는 플랫폼에서 찜한 게임은 빼요.
    return parsed.filter(isGameDeal).filter(isSupportedPlatform).map((deal) => ({
      ...deal,
      dealUrl: resolveStoreUrl(deal),
    }))
  } catch {
    return []
  }
}

export function saveWishlist(deals: GameDeal[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(deals))
  } catch {
    // quota / private mode
  }
}

const SUPPORTED_PLATFORMS: ReadonlySet<string> = new Set<Platform>([
  'Steam',
  'Epic Games',
  'PlayStation',
  'Xbox',
])

function isSupportedPlatform(deal: GameDeal) {
  return SUPPORTED_PLATFORMS.has(deal.platform)
}

function isGameDeal(value: unknown): value is GameDeal {
  if (!value || typeof value !== 'object') return false
  const deal = value as GameDeal
  return (
    typeof deal.id === 'string' &&
    typeof deal.title === 'string' &&
    typeof deal.platform === 'string' &&
    typeof deal.salePrice === 'number' &&
    typeof deal.discountRate === 'number'
  )
}
