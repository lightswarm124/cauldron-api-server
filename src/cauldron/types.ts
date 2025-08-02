export interface ContractCount {
  active: number;
  ended: number;
}

export interface Pool {
  owner_p2pkh_addr: string;
  owner_pkh: string;
  sats: number;
  token_id: string;
  tokens: number;
  tx_pos: number;
  txid: string;
}

export interface ActivePoolsResponse {
  active: Pool[];
}

export interface CurrentPrice {
  price: number;
}

export interface TotalValueLocked {
  satoshis: number;
}

export interface TokenValueLocked {
  satoshis: number;
  token_amount: number;
  token_id: string;
}

export interface AggregatedApyResponse {
  apy: string; // API returns APY as a string (e.g., "10.00")
  pools: number;
}

export interface TokenListItem {
  token_id: string;
  name: string | null;
  ticker: string | null;
  trade_volume: number;
}

export interface SearchByVolumeResponse {
  token_id: string;
  name: string | null;
  ticker: string | null;
  trade_volume: number;
}

export interface CandlestickData {
  time: number;
  open: number;
  close: number;
  high: number;
  low: number;
  volume_sats: number;
  volume_tokens: number;
  transaction_count: number;
}

export interface CandlesticksResponse {
  candlesticks: CandlestickData[];
}
