// src/cauldron/dto/get-candlesticks.dto.ts
import { IsOptional, IsString, IsNumber } from 'class-validator';

export class GetCandlesticksDto {
  @IsString()
  token: string; // Required, but will come from @Param, not @Query

  @IsOptional()
  @IsNumber()
  start?: number; // Unix timestamp for period start (default: 30 days ago in Rust)

  @IsOptional()
  @IsNumber()
  end?: number; // Unix timestamp for period end (default: now in Rust)

  @IsOptional()
  @IsNumber()
  stepsize?: number; // Seconds per interval (default: 3600 in Rust)
}
