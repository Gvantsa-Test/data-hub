import { MongoDBConnection } from "../../../../libs/shared/src/database/mongodb.connection";
import { Injectable } from "@nestjs/common";
import * as XLSX from "xlsx";

@Injectable()
export class FileService {
  constructor(private readonly mongoConnection: MongoDBConnection) {}

  async processFile(file: Express.Multer.File) {
    try {
      const workbook = XLSX.read(file.buffer);
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const data = XLSX.utils.sheet_to_json(worksheet);

      const db = this.mongoConnection.getDatabase();
      const collection = db.collection("uploaded_data");

      const result = await collection.insertMany(data);

      return {
        success: true,
        insertedCount: result.insertedCount,
        message: "File processed and data inserted successfully",
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }
}
