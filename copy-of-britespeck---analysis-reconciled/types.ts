
export interface Source {
  name: string;
  type: 'news' | 'social' | 'weather' | 'price' | 'official';
  url: string;
  reliability: number; // 0-100
  lastUpdated: string;
}

export interface MarketHistory {
  timestamp: string;
  price: number;
  newsSentiment: number;
}

export interface PredictionEvent {
  id: string;
  title: string;
  platform: 'Kalshi' | 'Polymarket' | 'DraftKings' | 'Coinbase' | 'Fanatics' | 'PredictIt' | 'Manifold' | 'FanDuel' | 'Robinhood';
  category: 'Trending' | 'Politics' | 'Sports' | 'Culture' | 'Finance' | 'Crypto' | 'Tech' | 'Climate' | 'Gaming' | 'Global';
  description: string;
  currentOdds: number; // probability 0-1
  reconciliationStatus: 'reconciled' | 'unreconciled';
  convictionScore: number; // 0-100
  history: MarketHistory[];
  sources: Source[];
  analysisSummary: string;
  volatilityRating: 'Low' | 'Medium' | 'High' | 'Extreme';
  eventUrl: string; // Deep link to the specific contract page
}

export interface BridgeResponse {
  events: PredictionEvent[];
}
