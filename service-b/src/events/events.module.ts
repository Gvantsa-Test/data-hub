import { Module } from "@nestjs/common";
import { KafkaService } from "../../../shared/src/messaging/kafka.service";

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
