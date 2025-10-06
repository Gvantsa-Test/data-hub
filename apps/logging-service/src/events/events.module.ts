import { Module } from "@nestjs/common";
import { KafkaService } from "@data-hub/shared";

@Module({
  providers: [
    {
      provide: KafkaService,
      useFactory: () => new KafkaService(process.env.KAFKA_BROKER),
    },
  ],
  exports: [KafkaService],
})
export class EventsModule {}
