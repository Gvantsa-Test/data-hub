import { MongoDBConnection } from "../../../../libs/shared/src/database/mongodb.connection";
import { PaginationDto } from "../../../../libs/shared/src/dto/base.dto";
import { Injectable } from "@nestjs/common";

@Injectable()
export class SearchService {
  constructor(private readonly mongoConnection: MongoDBConnection) {}

  async search(query: string, pagination: PaginationDto) {
    const db = this.mongoConnection.getDatabase();
    const collection = db.collection("data");

    const searchFilter = {
      $or: [
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } },
      ],
    };

    const skip = ((pagination.page || 1) - 1) * (pagination.limit || 10);
    const limit = pagination.limit || 10;

    const results = await collection
      .find(searchFilter)
      .skip(skip)
      .limit(limit)
      .toArray();

    const total = await collection.countDocuments(searchFilter);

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
