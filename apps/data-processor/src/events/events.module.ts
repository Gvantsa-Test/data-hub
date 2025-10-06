import { KafkaService } from "../../../../libs/shared/src/messaging/kafka.service";
import { Module } from "@nestjs/common";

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
