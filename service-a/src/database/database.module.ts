import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongoDBConnection } from "../../../shared/src/database/mongodb.connection";
import { RedisConnection } from "../../../shared/src/database/redis.connection";

@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: MongoDBConnection,
      inject: [ConfigService],
      useFactory: (config: ConfigService) =>
        new MongoDBConnection(config.get<string>("MONGODB_URI")),
    },
    {
      provide: RedisConnection,
      inject: [ConfigService],
      useFactory: (config: ConfigService) =>
        new RedisConnection(config.get<string>("REDIS_URL")),
    },
  ],
  exports: [MongoDBConnection, RedisConnection],
})
export class DatabaseModule {}
