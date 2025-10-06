import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { Db, MongoClient } from "mongodb";

@Injectable()
export class MongoDBConnection implements OnModuleInit, OnModuleDestroy {
  private client: MongoClient;
  private db: Db;

  constructor(private readonly connectionString: string) {}

  async onModuleInit() {
    console.log("MongoDB Connection String:", this.connectionString);
    console.log("Environment MONGODB_URI:", process.env.MONGODB_URI);

    if (!this.connectionString) {
      throw new Error("MONGODB_URI is not defined in environment variables");
    }

    console.log("Connecting to MongoDB...", this.connectionString);

    this.client = new MongoClient(this.connectionString);
    await this.client.connect();
    this.db = this.client.db();
  }

  async onModuleDestroy() {
    if (this.client) {
      await this.client.close();
    }
  }

  getDatabase(): Db {
    return this.db;
  }

  getClient(): MongoClient {
    return this.client;
  }
}
