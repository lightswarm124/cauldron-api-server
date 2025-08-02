export interface OraclePrice {
  timestamp: number;
  price: number;
}

export type OracleHistoryResponse = OraclePrice[];
export type OracleClosestResponse = OraclePrice;
