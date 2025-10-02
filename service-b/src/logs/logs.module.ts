import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module";
import { EventsModule } from "../events/events.module";
import { LogsController } from "../logs/logs.controller";
import { LogsService } from "../logs/logs.service";

@Module({
  imports: [DatabaseModule, EventsModule],
  controllers: [LogsController],
  providers: [LogsService],
})
export class LogsModule {}
