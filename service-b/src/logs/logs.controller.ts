import { DateRangeDto, PaginationDto } from "../../../shared/src/dto/base.dto";
import { Controller, Get, Query } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { LogsService } from "../logs/logs.service";

@ApiTags("Logs")
@Controller("logs")
export class LogsController {
  constructor(private readonly logsService: LogsService) {}

  @Get()
  @ApiOperation({ summary: "Get logs with filters" })
  async getLogs(
    @Query() pagination: PaginationDto,
    @Query() dateRange: DateRangeDto,
    @Query("type") type?: string
  ) {
    return this.logsService.getLogs(pagination, dateRange, type);
  }
}
