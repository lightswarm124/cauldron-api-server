// src/cauldron/mock.data.ts
import {
  ContractCount,
  ActivePoolsResponse,
  CurrentPrice,
  TotalValueLocked,
  TokenValueLocked,
  AggregatedApyResponse,
  TokenListItem,
  SearchByVolumeResponse,
  CandlesticksResponse,
} from './types';

export const tokenID =
  'b79bfc8246b5fc4707e7c7dedcb6619ef1ab91f494a790c20b0f4c422ed95b92';

export const mockContractCount: ContractCount = {
  active: 100,
  ended: 10,
};

export const mockActivePools: ActivePoolsResponse = {
  active: [
    {
      owner_p2pkh_addr:
        'bitcoincash:zqmvqqsd6w08e4nvy8er0hzn6wzxvxj40u7tlk8wl3',
      owner_pkh: '36c0020dd39e7cd66c21f237dc53d384661a557f',
      sats: 776661580,
      token_id: tokenID,
      tokens: 16,
      tx_pos: 0,
      txid: '94a933a0fa55093a0965eb867f1b9cac2bb07488ced4825bc31f86c9371f76aa',
    },
  ],
};

export const mockCurrentPrice: CurrentPrice = {
  price: 1000.0,
};

export const mockTotalValueLocked: TotalValueLocked = {
  satoshis: 1459676788,
};

export const mockTokenValueLocked: TokenValueLocked = {
  satoshis: 1459676788,
  token_amount: 19,
  token_id: tokenID,
};

export const mockAggregatedApy: AggregatedApyResponse = {
  apy: '10.00',
  pools: 100,
};

export const mockTokenList: TokenListItem[] = [
  {
    token_id: tokenID,
    name: 'TokenA',
    ticker: 'TKA',
    trade_volume: 1000,
  },
  {
    token_id: 'anotherTokenId',
    name: 'TokenB',
    ticker: 'TKB',
    trade_volume: 500,
  },
];

export const mockSearchByVolume: SearchByVolumeResponse[] = [
  {
    token_id: tokenID,
    name: 'TokenA',
    ticker: 'TKA',
    trade_volume: 1000,
  },
];

export const mockCandlesticks: CandlesticksResponse = {
  candlesticks: [
    {
      time: 1727963300,
      open: 40.0,
      close: 60.0,
      high: 60.0,
      low: 40.0,
      volume_sats: 200000,
      volume_tokens: 4000,
      transaction_count: 2,
    },
    {
      time: 1727963900,
      open: 80.0,
      close: 100.0,
      high: 100.0,
      low: 80.0,
      volume_sats: 360000,
      volume_tokens: 4000,
      transaction_count: 2,
    },
  ],
};
