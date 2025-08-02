import { IsOptional, IsString, IsNumber } from 'class-validator';

export class GetAggregatedApyDto {
  @IsOptional()
  @IsString()
  token?: string;

  @IsOptional()
  @IsString()
  pkh?: string;

  @IsOptional()
  @IsNumber()
  start?: number;

  @IsOptional()
  @IsNumber()
  end?: number;
}
