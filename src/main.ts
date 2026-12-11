import "dotenv/config"
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from "@nestjs/common";
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const logger  = new Logger("Main");
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.RMQ,
    options: {
      urls:['amqp://guest:guest@localhost:5672'],
      queue:'rider_queue',
      queueOptions:{
        durable:true,
      }
    }
  });

  await app.listen();
  logger.log(`Rider service is listening on rider_queue`);
}
void bootstrap();
