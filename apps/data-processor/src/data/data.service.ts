import { MongoDBConnection } from "../../../../libs/shared/src/database/mongodb.connection";
import { PaginationDto } from "../../../../libs/shared/src/dto/base.dto";
import { Injectable } from "@nestjs/common";
import axios from "axios";

@Injectable()
export class DataService {
  constructor(private readonly mongoConnection: MongoDBConnection) {}

  async fetchExternalData(url: string) {
    try {
      const response = await axios.get(url);
      return {
        success: true,
        data: response.data,
        timestamp: new Date(),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        timestamp: new Date(),
      };
    }
  }

  async searchData(searchParams: any, pagination: PaginationDto) {
    const db = this.mongoConnection.getDatabase();
    const collection = db.collection("data");

    const skip = ((pagination.page || 1) - 1) * (pagination.limit || 10);
    const limit = pagination.limit || 10;

    const results = await collection
      .find(searchParams)
      .skip(skip)
      .limit(limit)
      .toArray();

    const total = await collection.countDocuments(searchParams);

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
