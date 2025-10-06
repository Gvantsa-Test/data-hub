import { Controller, Get, Query } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { PaginationDto } from "../../../../libs/shared/src/dto/base.dto";
import { SearchService } from "./search.service";

@ApiTags("Search")
@Controller("search")
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get()
  @ApiOperation({ summary: "Search data with filters and pagination" })
  async search(
    @Query("query") query: string,
    @Query() pagination: PaginationDto
  ) {
    return this.searchService.search(query, pagination);
  }
}
