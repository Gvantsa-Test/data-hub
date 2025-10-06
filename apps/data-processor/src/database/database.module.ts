import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongoDBConnection } from "../../../../libs/shared/src/database/mongodb.connection";
import { RedisConnection } from "../../../../libs/shared/src/database/redis.connection";

@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: MongoDBConnection,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const mongoUri = config.get<string>("MONGODB_URI");
        console.log("ConfigService MONGODB_URI:", mongoUri);
        return new MongoDBConnection(mongoUri);
      },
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
