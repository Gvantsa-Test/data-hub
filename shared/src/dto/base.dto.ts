import { IsDate, IsNumber, IsOptional, IsString } from "class-validator";

export class PaginationDto {
  @IsOptional()
  @IsNumber()
  page?: number = 1;

  @IsOptional()
  @IsNumber()
  limit?: number = 10;
}

export class DateRangeDto {
  @IsOptional()
  @IsDate()
  startDate?: Date;

  @IsOptional()
  @IsDate()
  endDate?: Date;
}

export class ApiEventDto {
  @IsString()
  action: string;

  @IsString()
  service: string;

  @IsDate()
  timestamp: Date;

  @IsOptional()
  metadata?: Record<string, any>;
}
