import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongoDBConnection } from "../../../shared/src/database/mongodb.connection";
import { RedisConnection } from "../../../shared/src/database/redis.connection";

@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: MongoDBConnection,
      useFactory: (configService: ConfigService) =>
        new MongoDBConnection(configService.get<string>("MONGODB_URI")),
      inject: [ConfigService],
    },
    {
      provide: RedisConnection,
      useFactory: (configService: ConfigService) =>
        new RedisConnection(configService.get<string>("REDIS_URL")),
      inject: [ConfigService],
    },
  ],
  exports: [MongoDBConnection, RedisConnection],
})
export class DatabaseModule {}
