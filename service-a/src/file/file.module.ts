import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module";
import { EventsModule } from "../events/events.module";
import { FileController } from "../file/file.controller";
import { FileService } from "../file/file.service";

@Module({
  imports: [DatabaseModule, EventsModule],
  controllers: [FileController],
  providers: [FileService],
})
export class FileModule {}
