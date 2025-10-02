import { MongoDBConnection } from "../../../shared/src/database/mongodb.connection";
import { DateRangeDto, PaginationDto } from "../../../shared/src/dto/base.dto";
import { Injectable } from "@nestjs/common";

@Injectable()
export class LogsService {
  constructor(private readonly mongoConnection: MongoDBConnection) {}

  async getLogs(
    pagination: PaginationDto,
    dateRange: DateRangeDto,
    type?: string
  ) {
    const db = this.mongoConnection.getDatabase();
    const collection = db.collection("logs");

    const filter: any = {};

    if (type) {
      filter.type = type;
    }

    if (dateRange.startDate || dateRange.endDate) {
      filter.timestamp = {};
      if (dateRange.startDate) {
        filter.timestamp.$gte = dateRange.startDate;
      }
      if (dateRange.endDate) {
        filter.timestamp.$lte = dateRange.endDate;
      }
    }

    const skip = ((pagination.page || 1) - 1) * (pagination.limit || 10);
    const limit = pagination.limit || 10;

    const results = await collection
      .find(filter)
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();

    const total = await collection.countDocuments(filter);

    return {
      data: results,
      pagination: {
        page: pagination.page || 1,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }
}
