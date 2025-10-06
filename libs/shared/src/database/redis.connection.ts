import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { createClient, RedisClientType } from "redis";

@Injectable()
export class RedisConnection implements OnModuleInit, OnModuleDestroy {
  private client: RedisClientType;

  constructor(private readonly connectionString: string) {}

  async onModuleInit() {
    this.client = createClient({ url: this.connectionString });
    await this.client.connect();
  }

  async onModuleDestroy() {
    await this.client.disconnect();
  }

  getClient(): RedisClientType {
    return this.client;
  }
}
