import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { DataModule } from "./data/data.module";
import { EventsModule } from "./events/events.module";
import { FileModule } from "./file/file.module";
import { SearchModule } from "./search/search.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [".env", "../.env"],
    }),
    DataModule,
    FileModule,
    SearchModule,
    EventsModule,
  ],
})
export class AppModule {}
