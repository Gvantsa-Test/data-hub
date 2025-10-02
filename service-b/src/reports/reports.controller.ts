import { DateRangeDto } from "../../../shared/src/dto/base.dto";
import { Controller, Get, Query } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { ReportsService } from "../reports/reports.service";

@ApiTags("Reports")
@Controller("reports")
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get("pdf")
  @ApiOperation({ summary: "Generate PDF report with charts" })
  async generateReport(@Query() dateRange: DateRangeDto) {
    return this.reportsService.generatePDFReport(dateRange);
  }
}
