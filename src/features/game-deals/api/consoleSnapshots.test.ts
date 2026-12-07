import { describe, expect, it } from 'vitest'
import { getPlayStationSnapshotDeals, getXboxSnapshotDeals } from './consoleSnapshots'
import { consoleDealSnapshot } from './snapshots/consoleDeals'

describe('콘솔 스냅샷', () => {
  it('플랫폼별로 할인율 내림차순이다', () => {
    const platforms = [getPlayStationSnapshotDeals(), getXboxSnapshotDeals()]
    for (const deals of platforms) {
      const rates = deals.map((deal) => deal.discountRate)
      expect(rates).toEqual([...rates].sort((a, b) => b - a))
    }
  })

  it('닌텐도 목록은 더 이상 들어 있지 않다', () => {
    expect('nintendo' in consoleDealSnapshot).toBe(false)
  })
})
