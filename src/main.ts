import { NestFactory, Reflector } from '@nestjs/core';
import * as dotenv from 'dotenv';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';

//Local Import
import { ApiModule } from './api.module';
import { Messages } from './common/messages';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

//Config Environment
dotenv.config()

async function bootstrap() {
  const api = await NestFactory.create(ApiModule);
  const PORT = process.env.PORT || 3000

  //Doc API
  const docs = new DocumentBuilder()
    .setTitle(process.env['API_NAME'])
    .setDescription('API FOR CARENT')
    .setVersion('1.0')
    .build()

  //Swagger
  const docu = SwaggerModule.createDocument(api, docs)
  SwaggerModule.setup(`/${process.env['API_NAME']}`, api, docu);

  //Init Validators
  api.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  api.useGlobalInterceptors(new ClassSerializerInterceptor(api.get(Reflector)))

  //Init corps
  api.enableCors();
  await api.listen(PORT, '0.0.0.0', () => {
    console.log(Messages.INIT_SERVER)
  });
}
bootstrap();
