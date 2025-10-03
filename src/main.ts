import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //establecer validaciones  
  // de formato de request

app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true, // Lanza una excepcion en caso de atributos  
                    // que no esten 
    forbidNonWhitelisted: true, //quita atributos que no esten en el dto

    transform: true, // transforma los tipos de datos 
  })
)

  app.enableCors();
  await app.listen(process.env.PORT ?? 3010);
}
bootstrap();
