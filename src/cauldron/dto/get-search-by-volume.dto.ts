import { IsString } from 'class-validator';

export class GetSearchByVolumeDto {
  @IsString()
  search_query: string;
}
