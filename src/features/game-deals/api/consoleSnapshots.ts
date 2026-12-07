import type { GameDeal } from '../types'
import { consoleDealSnapshot } from './snapshots/consoleDeals'

export function canFetchPlayStationLive() {
  return import.meta.env.DEV || import.meta.env.VITE_USE_PLAYSTATION_PROXY === 'true'
}

export function canFetchXboxLive() {
  return import.meta.env.DEV || import.meta.env.VITE_USE_XBOX_PROXY === 'true'
}

function sortByDiscount(deals: GameDeal[]) {
  return [...deals].sort((a, b) => b.discountRate - a.discountRate)
}

export function getPlayStationSnapshotDeals(): GameDeal[] {
  return sortByDiscount(consoleDealSnapshot.playstation ?? [])
}

export function getXboxSnapshotDeals(): GameDeal[] {
  return sortByDiscount(consoleDealSnapshot.xbox ?? [])
}
