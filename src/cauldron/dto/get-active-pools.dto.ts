import { IsOptional, IsString } from 'class-validator';

export class GetActivePoolsDto {
  @IsOptional()
  @IsString()
  token?: string;

  @IsOptional()
  @IsString()
  pkh?: string;
}
