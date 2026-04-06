import {
  AI_RECS,
  DUMMY_INDEX_STRIP,
  DUMMY_QUOTES,
  DUMMY_SECTOR_CELLS,
  DUMMY_TICKERS,
  DUMMY_USDKRW,
  DEMO_WATCHLIST,
  SECTOR_HEATMAP_COUNT,
} from '../mock/stocks.mock'

/**
 * 주식 대시보드가 필요로 하는 데이터를 한 번에 제공합니다.
 * 현재는 mock 기반이며, 추후 여기만 실제 API로 교체하면 됩니다.
 */
export async function loadStocksDashboard() {
  return {
    meta: {
      mode: 'mock',
    },
    watchlist: DEMO_WATCHLIST,
    quotesBySymbol: DUMMY_QUOTES,
    usdKrw: DUMMY_USDKRW,
    tickers: DUMMY_TICKERS,
    indexStrip: DUMMY_INDEX_STRIP,
    sectorCells: DUMMY_SECTOR_CELLS,
    sectorHeatmapCount: SECTOR_HEATMAP_COUNT,
    aiRecs: AI_RECS,
  }
}

