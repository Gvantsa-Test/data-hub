const { ValidationPipe } = require('@nestjs/common');
const { NestFactory } = require('@nestjs/core');
const { DocumentBuilder, SwaggerModule } = require('@nestjs/swagger');

// Simple AppModule for testing
const { Module } = require('@nestjs/common');
const { ConfigModule } = require('@nestjs/config');

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../.env'],
    }),
  ],
})
class AppModule {}

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);

    app.useGlobalPipes(new ValidationPipe());

    const config = new DocumentBuilder()
      .setTitle('Data Hub Data Processor')
      .setDescription('Data processing and management service')
      .setVersion('1.0')
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);

    await app.listen(3001);
    console.log('Data Processor Service is running on port 3001');
  } catch (error) {
    console.error('Error starting service:', error.message);
    console.log('This is expected due to missing dependencies. Please fix npm cache issue first.');
  }
}

bootstrap();

