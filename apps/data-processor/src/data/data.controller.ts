import { PaginationDto } from "../../../../libs/shared/src/dto/base.dto";
import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { DataService } from "./data.service";

@ApiTags("Data")
@Controller("data")
export class DataController {
  constructor(private readonly dataService: DataService) {}

  @Get("fetch")
  @ApiOperation({ summary: "Fetch data from external API" })
  @ApiResponse({ status: 200, description: "Data fetched successfully" })
  async fetchData(@Query("url") url: string) {
    return this.dataService.fetchExternalData(url);
  }

  @Post("search")
  @ApiOperation({ summary: "Search data with pagination" })
  @ApiResponse({ status: 200, description: "Search results" })
  async searchData(
    @Body() searchParams: any,
    @Query() pagination: PaginationDto
  ) {
    return this.dataService.searchData(searchParams, pagination);
  }
}
